import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {describe, it} from 'node:test'
import {
  catalog,
  parseSkill,
  search,
  validateSymmetry,
  verifyDirectories,
} from './catalog.mjs'

const pairs = JSON.parse(readFileSync('pairs.json', 'utf8'))

function makeDoc({
  name,
  description,
  title,
  steps = ['First step.', 'Second step.'],
  extraLines = [],
}) {
  const numbered = steps.map((text, idx) => `${idx + 1}. ${text}`).join('\n')
  const tail = extraLines.length ? '\n\n' + extraLines.join('\n\n') : ''
  return `---\nname: ${name}\ndescription: ${description}\n---\n\n# ${title}\n\n${numbered}${tail}\n`
}

describe('repository catalog & 12 TR/EN pairs', () => {
  const rows = catalog(pairs)

  it('loads all 12 bilingual skill pairs with valid paths and descriptions', () => {
    assert.equal(rows.length, 12)
    for (const row of rows) {
      assert.match(row.tr.path, /^skills\/[a-z0-9-]+\/SKILL\.md$/)
      assert.match(row.en.path, /^skills-en\/[a-z0-9-]+\/SKILL\.md$/)
      assert.ok(row.tr.description.length > 10)
      assert.ok(row.en.description.length > 10)
    }
  })

  for (const [trSlug, enSlug] of Object.entries(pairs)) {
    it(`validates frontmatter and TR/EN structural symmetry for ${trSlug} <-> ${enSlug}`, () => {
      const trPath = `skills/${trSlug}/SKILL.md`
      const enPath = `skills-en/${enSlug}/SKILL.md`
      const trSkill = parseSkill(readFileSync(trPath, 'utf8'), trSlug, trPath, 'tr')
      const enSkill = parseSkill(readFileSync(enPath, 'utf8'), enSlug, enPath, 'en')

      assert.equal(trSkill.name, trSlug)
      assert.equal(enSkill.name, enSlug)
      assert.deepEqual(trSkill.headings, [1])
      assert.deepEqual(enSkill.headings, [1])
      assert.equal(trSkill.steps, enSkill.steps)
      assert.equal(trSkill.examples, enSkill.examples)
      assert.equal(trSkill.codeBlocks, enSkill.codeBlocks)
      assert.equal(trSkill.blocks, enSkill.blocks)
      assert.doesNotThrow(() => validateSymmetry(trSkill, enSkill))
    })
  }

  it('verifies 1-to-1 directory coverage across skills/, skills-en/, and pairs.json', () => {
    assert.doesNotThrow(() => verifyDirectories(rows))
  })

  it('verifies README.md bilingual skill tables list all 12 TR and EN pairs in matching order', () => {
    const readme = readFileSync('README.md', 'utf8')
    const trLinks = [...readme.matchAll(/\(skills\/([^/]+)\/SKILL\.md\)/g)].map(m => m[1])
    const enLinks = [...readme.matchAll(/\(skills-en\/([^/]+)\/SKILL\.md\)/g)].map(m => m[1])
    assert.deepEqual(trLinks, Object.keys(pairs))
    assert.deepEqual(enLinks, Object.values(pairs))
  })
})

describe('bilingual search', () => {
  const rows = catalog(pairs)

  it('matches Turkish and English terms with diacritic and dotless-ı folding', () => {
    assert.equal(search(rows, 'ERISILEBILIRLIK')[0].en.name, 'review-accessibility')
    assert.equal(search(rows, 'erişilebilirlik')[0].tr.name, 'erisilebilirlik-incele')
    assert.equal(search(rows, 'İncele').length >= 3, true)
    assert.equal(search(rows, 'compare-local-models')[0].tr.name, 'yerel-model-karsilastir')
    assert.equal(search(rows, '').length, 12)
    assert.deepEqual(search(rows, 'nonexistent-query-xyz'), [])
  })

  it('emits valid JSON from CLI search', () => {
    const out = execFileSync(process.execPath, ['catalog.mjs', 'data', 'migration'], {
      encoding: 'utf8',
    })
    const parsed = JSON.parse(out)
    assert.equal(parsed.length, 1)
    assert.equal(parsed[0].tr.name, 'veri-gecisini-planla')
    assert.equal(parsed[0].en.name, 'plan-data-migration')
  })
})

describe('frontmatter validation errors', () => {
  it('rejects invalid, empty, or duplicate slugs and invalid pairs mappings', () => {
    assert.throws(() => catalog(null), /non-null object/)
    assert.throws(() => catalog([]), /non-null object/)
    assert.throws(() => catalog({}), /must not be empty/)
    assert.throws(() => catalog({'../bad': 'test'}), /Invalid or duplicate pairing/)
    assert.throws(() => catalog({'Bad-Case': 'test'}), /Invalid or duplicate pairing/)
    assert.throws(() => catalog({'same-slug': 'same-slug'}), /Invalid or duplicate pairing/)
    assert.throws(
      () =>
        catalog(
          {'tr-one': 'dup-en', 'tr-two': 'dup-en'},
          path => {
            const slug = path.split('/')[1]
            return makeDoc({
              name: slug,
              description: path.startsWith('skills/') ? 'Türkçe açıklama.' : 'English description.',
              title: path.startsWith('skills/') ? 'Türkçe başlık' : 'English title',
            })
          },
        ),
      /Invalid or duplicate pairing dup-en/,
    )
  })

  it('rejects missing, unclosed, malformed, duplicate, or unknown frontmatter keys', () => {
    assert.throws(() => catalog({check: 'other'}, () => 'no header'), /Check front matter/)
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\n# Baslik\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Check front matter/,
    )
    assert.throws(
      () => parseSkill(' ---\nname: ornek\ndescription: Aciklama\n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Check front matter/,
    )
    assert.throws(
      () => parseSkill('---\nname: wrong-slug\ndescription: Aciklama\n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Check front matter/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Missing front matter key "description"/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\nname: ornek\ndescription: Aciklama\n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Duplicate front matter key "name"/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\nauthor: bot\n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Unexpected front matter key "author"/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\n\ndescription: Aciklama\n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Malformed front matter line/,
    )
    assert.throws(
      () => parseSkill('---\nname: "ornek"\ndescription: Aciklama\n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Unnormalized front matter value/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama   \n---\n\n# Baslik\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Unnormalized front matter value/,
    )
  })

  it('rejects missing H1, multiple H1s, unclosed code fences, and non-sequential steps', () => {
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\n---\n\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Empty skill body/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\n---\n\n1. Adim\n', 'ornek', 'skills/ornek/SKILL.md'),
      /must start with an H1 heading/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\n---\n\n# Bir\n\n1. Adim\n\n# Iki\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Multiple H1 headings/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\n---\n\n# Baslik\n\nSadece paragraf.\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Missing numbered workflow steps/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\n---\n\n# Baslik\n\n1. Birinci\n3. Ucuncu\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Expected step 2 but found 3/,
    )
    assert.throws(
      () => parseSkill('---\nname: ornek\ndescription: Aciklama\n---\n\n# Baslik\n\n1. Birinci\n\n```sh\necho hi\n', 'ornek', 'skills/ornek/SKILL.md'),
      /Unclosed code fence/,
    )
    assert.throws(
      () =>
        parseSkill(
          makeDoc({
            name: 'ornek',
            description: 'Türkçe açıklama.',
            title: 'Türkçe başlık',
            extraLines: ['Example — wrong language prefix in TR skill.'],
          }),
          'ornek',
          'skills/ornek/SKILL.md',
          'tr',
        ),
      /Wrong language example prefix/,
    )
  })
})

describe('TR/EN symmetry validation errors', () => {
  it('rejects step count asymmetry between paired TR and EN skills', () => {
    assert.throws(
      () =>
        catalog({'tr-skill': 'en-skill'}, path =>
          path.startsWith('skills/')
            ? makeDoc({
                name: 'tr-skill',
                description: 'Türkçe açıklama.',
                title: 'Türkçe başlık',
                steps: ['Bir.', 'İki.', 'Üç.'],
              })
            : makeDoc({
                name: 'en-skill',
                description: 'English description.',
                title: 'English title',
                steps: ['One.', 'Two.'],
              }),
        ),
      /Step count mismatch \(3 vs 2\)/,
    )
  })

  it('rejects heading, example, code block, and untranslated text asymmetry', () => {
    assert.throws(
      () =>
        catalog({'tr-skill': 'en-skill'}, path =>
          path.startsWith('skills/')
            ? makeDoc({
                name: 'tr-skill',
                description: 'Same untranslated description.',
                title: 'Türkçe başlık',
              })
            : makeDoc({
                name: 'en-skill',
                description: 'Same untranslated description.',
                title: 'English title',
              }),
        ),
      /Untranslated duplicate description/,
    )

    assert.throws(
      () =>
        catalog({'tr-skill': 'en-skill'}, path =>
          path.startsWith('skills/')
            ? makeDoc({
                name: 'tr-skill',
                description: 'Türkçe açıklama.',
                title: 'Same Title',
              })
            : makeDoc({
                name: 'en-skill',
                description: 'English description.',
                title: 'Same Title',
              }),
        ),
      /Untranslated duplicate H1 title/,
    )

    assert.throws(
      () =>
        catalog({'tr-skill': 'en-skill'}, path =>
          path.startsWith('skills/')
            ? makeDoc({
                name: 'tr-skill',
                description: 'Türkçe açıklama.',
                title: 'Türkçe başlık',
                extraLines: ['## Ek notlar'],
              })
            : makeDoc({
                name: 'en-skill',
                description: 'English description.',
                title: 'English title',
              }),
        ),
      /Heading structure mismatch/,
    )

    assert.throws(
      () =>
        catalog({'tr-skill': 'en-skill'}, path =>
          path.startsWith('skills/')
            ? makeDoc({
                name: 'tr-skill',
                description: 'Türkçe açıklama.',
                title: 'Türkçe başlık',
                extraLines: ['Örnek — Türkçe örnek satırı.'],
              })
            : makeDoc({
                name: 'en-skill',
                description: 'English description.',
                title: 'English title',
              }),
        ),
      /Example section mismatch/,
    )

    assert.throws(
      () =>
        catalog({'tr-skill': 'en-skill'}, path =>
          path.startsWith('skills/')
            ? makeDoc({
                name: 'tr-skill',
                description: 'Türkçe açıklama.',
                title: 'Türkçe başlık',
                extraLines: ['```sh\nnode --test\n```'],
              })
            : makeDoc({
                name: 'en-skill',
                description: 'English description.',
                title: 'English title',
              }),
        ),
      /Code block count mismatch/,
    )
  })

  it('rejects unpaired or missing directories in skills/ and skills-en/', () => {
    const sampleRows = [
      {
        tr: {name: 'tr-one', description: 'TR', path: 'skills/tr-one/SKILL.md'},
        en: {name: 'en-one', description: 'EN', path: 'skills-en/en-one/SKILL.md'},
      },
    ]
    const dirent = name => ({name, isDirectory: () => true})

    assert.throws(
      () =>
        verifyDirectories(sampleRows, dir =>
          dir === 'skills' ? [dirent('tr-one'), dirent('orphan-tr')] : [dirent('en-one')],
        ),
      /Unpaired directory skills\/orphan-tr/,
    )
    assert.throws(
      () =>
        verifyDirectories(sampleRows, dir => (dir === 'skills' ? [dirent('tr-one')] : [])),
      /Missing skill directory skills-en\/en-one/,
    )
  })
})

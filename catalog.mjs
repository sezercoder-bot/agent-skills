import {readFileSync, readdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/
const REQUIRED_FRONTMATTER_KEYS = ['name', 'description']

export function parseSkill(rawContent, slug, path, lang = path.startsWith('skills/') ? 'tr' : 'en') {
  if (typeof rawContent !== 'string')
    throw Error('Missing content in ' + path)
  const normalized = rawContent.replaceAll('\r\n', '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match)
    throw Error('Check front matter in ' + path)

  const fields = new Map()
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^([a-z][a-z0-9_-]*): (.+)$/)
    if (!kv)
      throw Error('Malformed front matter line in ' + path)
    const [, key, rawValue] = kv
    if (fields.has(key))
      throw Error(`Duplicate front matter key "${key}" in ${path}`)
    if (!REQUIRED_FRONTMATTER_KEYS.includes(key))
      throw Error(`Unexpected front matter key "${key}" in ${path}`)
    if (rawValue !== rawValue.trim() || /^['"]|['"]$/.test(rawValue))
      throw Error(`Unnormalized front matter value for "${key}" in ${path}`)
    fields.set(key, rawValue)
  }

  for (const requiredKey of REQUIRED_FRONTMATTER_KEYS) {
    if (!fields.has(requiredKey))
      throw Error(`Missing front matter key "${requiredKey}" in ${path}`)
  }

  const name = fields.get('name')
  const description = fields.get('description')
  if (name !== slug || !description)
    throw Error('Check front matter in ' + path)

  const body = match[2].trim()
  if (!body)
    throw Error('Empty skill body in ' + path)

  const lines = body.split('\n')
  const firstHeading = lines[0].match(/^# (\S.*)$/)
  if (!firstHeading)
    throw Error('Skill body must start with an H1 heading in ' + path)
  const title = firstHeading[1].trim()

  const headings = []
  let steps = 0
  let examples = 0
  let codeBlocks = 0
  let activeFence = null
  const examplePattern = lang === 'tr' ? /^Örnek\b/ : /^Example\b/
  const wrongLangExamplePattern = lang === 'tr' ? /^Example\b/ : /^Örnek\b/

  for (const line of lines) {
    const fenceMatch = line.match(/^(`{3,}|~{3,})/)
    if (fenceMatch) {
      const marker = fenceMatch[1]
      if (!activeFence) {
        activeFence = marker
      } else if (marker[0] === activeFence[0] && marker.length >= activeFence.length) {
        activeFence = null
        codeBlocks += 1
      }
      continue
    }
    if (activeFence) continue

    const headingMatch = line.match(/^(#{1,6}) (\S.*)$/)
    if (headingMatch) {
      const level = headingMatch[1].length
      if (level === 1 && headings.includes(1))
        throw Error('Multiple H1 headings in ' + path)
      headings.push(level)
      continue
    }

    const stepMatch = line.match(/^(\d+)\. (\S.*)$/)
    if (stepMatch) {
      const stepNumber = Number(stepMatch[1])
      if (stepNumber !== steps + 1)
        throw Error(`Expected step ${steps + 1} but found ${stepNumber} in ${path}`)
      steps += 1
      continue
    }

    if (wrongLangExamplePattern.test(line))
      throw Error(`Wrong language example prefix in ${path}`)
    if (examplePattern.test(line))
      examples += 1
  }

  if (activeFence)
    throw Error('Unclosed code fence in ' + path)
  if (steps === 0)
    throw Error('Missing numbered workflow steps in ' + path)

  const blocks = body.split(/\n\n+/).length

  return {
    name,
    description,
    path,
    title,
    headings,
    steps,
    examples,
    codeBlocks,
    blocks,
  }
}

export function validateSymmetry(trSkill, enSkill) {
  const pairLabel = `${trSkill.name} <-> ${enSkill.name}`
  if (trSkill.description === enSkill.description)
    throw Error(`Untranslated duplicate description in pair ${pairLabel}`)
  if (trSkill.title === enSkill.title)
    throw Error(`Untranslated duplicate H1 title in pair ${pairLabel}`)
  if (trSkill.headings.join(',') !== enSkill.headings.join(','))
    throw Error(`Heading structure mismatch in pair ${pairLabel}`)
  if (trSkill.steps !== enSkill.steps)
    throw Error(`Step count mismatch (${trSkill.steps} vs ${enSkill.steps}) in pair ${pairLabel}`)
  if (trSkill.examples !== enSkill.examples)
    throw Error(`Example section mismatch (${trSkill.examples} vs ${enSkill.examples}) in pair ${pairLabel}`)
  if (trSkill.codeBlocks !== enSkill.codeBlocks)
    throw Error(`Code block count mismatch (${trSkill.codeBlocks} vs ${enSkill.codeBlocks}) in pair ${pairLabel}`)
  if (trSkill.blocks !== enSkill.blocks)
    throw Error(`Paragraph block count mismatch (${trSkill.blocks} vs ${enSkill.blocks}) in pair ${pairLabel}`)
}

export function verifyDirectories(rows, listDir = dir => readdirSync(dir, {withFileTypes: true})) {
  const counts = {}
  for (const [dir, lang] of [['skills', 'tr'], ['skills-en', 'en']]) {
    const expected = new Set(rows.map(row => row[lang].name))
    const actual = new Set()
    for (const item of listDir(dir)) {
      if (!item.isDirectory()) continue
      if (!expected.has(item.name))
        throw Error(`Unpaired directory ${dir}/${item.name}`)
      actual.add(item.name)
    }
    for (const slug of expected) {
      if (!actual.has(slug))
        throw Error(`Missing skill directory ${dir}/${slug}`)
    }
    counts[lang] = actual.size
  }
  if (counts.tr !== counts.en || counts.tr !== rows.length)
    throw Error(`Directory symmetry mismatch (skills=${counts.tr}, skills-en=${counts.en}, pairs=${rows.length})`)
}

export function catalog(pairs, read = path => readFileSync(path, 'utf8')) {
  if (!pairs || typeof pairs !== 'object' || Array.isArray(pairs))
    throw Error('Pairs mapping must be a non-null object')
  const entries = Object.entries(pairs)
  if (entries.length === 0)
    throw Error('Pairs mapping must not be empty')

  const seen = new Set()
  for (const [trSlug, enSlug] of entries) {
    for (const slug of [trSlug, enSlug]) {
      if (typeof slug !== 'string' || !SLUG_PATTERN.test(slug) || seen.has(slug))
        throw Error('Invalid or duplicate pairing ' + slug)
      seen.add(slug)
    }
  }

  function loadSkill(dir, slug, lang) {
    const path = `${dir}/${slug}/SKILL.md`
    return parseSkill(read(path), slug, path, lang)
  }

  return entries.map(([trSlug, enSlug]) => {
    const trSkill = loadSkill('skills', trSlug, 'tr')
    const enSkill = loadSkill('skills-en', enSlug, 'en')
    validateSymmetry(trSkill, enSkill)
    return {
      tr: {name: trSkill.name, description: trSkill.description, path: trSkill.path},
      en: {name: enSkill.name, description: enSkill.description, path: enSkill.path},
    }
  })
}

export function search(rows, term) {
  const normalize = value => value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replaceAll('ı', 'i')
  const needle = normalize(term)
  return rows.filter(row => [row.tr, row.en].some(s =>
    normalize(`${s.name} ${s.name.replaceAll('-', ' ')} ${s.description}`).includes(needle)))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const pairs = JSON.parse(readFileSync('pairs.json', 'utf8'))
    const rows = catalog(pairs)
    verifyDirectories(rows)
    console.log(JSON.stringify(search(rows, process.argv.slice(2).join(' ')), null, 2))
  } catch (e) { console.error(e.message); process.exitCode = 1 }
}

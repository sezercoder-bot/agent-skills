import {readFileSync, readdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

export function catalog(pairs, read = path => readFileSync(path,'utf8')) {
  const seen = new Set()
  function entry(dir, slug) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || seen.has(slug))
      throw Error('Invalid or duplicate pairing ' + slug)
    seen.add(slug)
    const path = dir + '/' + slug + '/SKILL.md'
    const metadata = read(path).replaceAll('\r\n','\n').match(/^---\n([\s\S]*?)\n---\n/)
    const name = metadata?.[1].match(/^name: (.+)$/m)?.[1]
    const description = metadata?.[1].match(/^description: (.+)$/m)?.[1]?.trim()
    if (name !== slug || !description) throw Error('Check front matter in ' + path)
    return {name, description, path}
  }
  return Object.entries(pairs).map(([tr,en]) =>
    ({tr:entry('skills',tr),en:entry('skills-en',en)}))
}

export function search(rows, term) {
  const normalize = value => value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu,'').replaceAll('ı','i')
  return rows.filter(row => [row.tr,row.en].some(s =>
    normalize(s.name+' '+s.description).includes(normalize(term))))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const pairs = JSON.parse(readFileSync('pairs.json','utf8'))
    const rows = catalog(pairs)
    for (const [dir, lang] of [['skills','tr'],['skills-en','en']]) {
      for (const item of readdirSync(dir,{withFileTypes:true}))
        if (item.isDirectory() && !rows.some(row => row[lang].name === item.name))
          throw Error('Unpaired directory ' + item.name)
    }
    console.log(JSON.stringify(search(rows, process.argv.slice(2).join(' ')), null, 2))
  } catch (e) { console.error(e.message); process.exitCode = 1 }
}

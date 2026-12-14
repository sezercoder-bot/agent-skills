import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {catalog,search} from './catalog.mjs'
const rows = catalog(JSON.parse(readFileSync('pairs.json','utf8')))
assert.equal(rows.length,12)
assert.equal(search(rows,'ERISILEBILIRLIK')[0].en.name,'review-accessibility')
assert.equal(search(rows,'compare-local-models')[0].tr.name,'yerel-model-karsilastir')
assert.throws(() => catalog({'../bad':'test'}))
assert.throws(() => catalog({check:'other'}, () => 'no header'))

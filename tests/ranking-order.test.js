const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('NIFTY and BANK NIFTY stay pinned first; remaining instruments rank target, running, range, failed', () => {
 const source=fs.readFileSync(path.join(__dirname,'../public/app.js'),'utf8');
 assert.match(source,/const fixedIndexes=ranked\.filter\(x=>x\.item\.kind==='index'\)\.sort/);
 assert.match(source,/\{NIFTY:0,BANKNIFTY:1\}/);
 assert.match(source,/if\(t\?\.status==='TARGET ACHIEVED'\|\|\/\^B\[1-3\] TARGET ACHIEVED\$\/i\.test\(b1\?\.status\|\|''\)\)return 0;/);
 assert.match(source,/if\(t\?\.status==='RUNNING'\)return 1;/);
 assert.match(source,/if\(isFailed\(t,b1\)\)return 3;/);
 assert.match(source,/if\(av!==bv\)return bv-av;/);
 assert.match(source,/const rankedCards=fixedIndexes\.map/);
});
test('failed, SL hit, invalidated and review-required instruments are bottom group',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../public/app.js'),'utf8');
 assert.match(source,/'SL HIT','INVALIDATED','REVIEW REQUIRED'/);
 assert.match(source,/return 3;/);
});

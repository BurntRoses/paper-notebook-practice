import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {tsImport} from 'tsx/esm/api';

const {catalogPaper}=await tsImport('../src/practice/generated-paper.ts',import.meta.url);
const {renderPractice}=await tsImport('../src/practice/paper.ts',import.meta.url);
const {paperInfoLine}=await tsImport('../src/practice/paper-labels.ts',import.meta.url);
const root=new URL('../skills/paper-notebook-practice/examples/topics/',import.meta.url);
const read=async file=>JSON.parse(await readFile(new URL(file,root),'utf8'));
const catalog=await read('catalog.json');
const fixture=await read('engineering-qualification/constructor1-architecture-mock.json');
const prepared=catalogPaper(fixture);
assert.deepEqual(prepared.presentation.metaLines,['考试时间：240 分钟　满分：160 分']);
assert.equal(prepared.presentation.subtitle,'');
assert.deepEqual(prepared.sections,fixture.sections);
assert.deepEqual(catalogPaper(prepared),prepared,'catalog normalization must be idempotent');

const header=renderPractice(prepared,{kind:'exam',screenOnly:true,css:'',runtime:''}).match(/<header class="paper-chunk exam-heading[^>]*>[\s\S]*?<\/header>/)?.[0];
assert.ok(header,'exam header missing');
assert.equal((header.match(/考试时间/g)||[]).length,1);
assert.equal((header.match(/满分/g)||[]).length,1);

const variant=structuredClone(fixture);
variant.title='测试试卷';
delete variant.presentation.subtitle;
delete variant.presentation.metaLines;
const automatic=catalogPaper(variant);
assert.equal(automatic.presentation.subtitle,'原创模拟卷');
assert.deepEqual(automatic.presentation.metaLines,[paperInfoLine('zh',240,160)]);
variant.presentation.subtitle='';
variant.presentation.metaLines=[];
const omitted=catalogPaper(variant);
assert.equal(omitted.presentation.subtitle,'');
assert.deepEqual(omitted.presentation.metaLines,[]);
variant.presentation.subtitle='考试时间 240 分钟　满分 160 分';
const legacy=catalogPaper(variant);
assert.deepEqual(legacy.presentation.metaLines,[],'do not add a second row to an existing subtitle');

for(const entry of catalog.topics){
 const raw=await read(entry.file);
 const normalized=catalogPaper(raw);
 const p=raw.presentation??{};
 if(p.metaLines!==undefined){
  assert.deepEqual(normalized.presentation.metaLines,p.metaLines.map(line=>line.replace(/共\s*\d+\s*页[，,、\s]*/g,'')),entry.id+' explicit metadata must be preserved');
 }
 if(p.subtitle!==undefined)assert.equal(normalized.presentation.subtitle,p.subtitle,entry.id+' explicit subtitle must be preserved');
}
console.log('Paper header regression checks passed ('+catalog.topics.length+' topic papers).');

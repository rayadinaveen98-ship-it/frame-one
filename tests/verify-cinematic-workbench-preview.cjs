/* Isolated design gate source invariants; not a claim of runtime visual acceptance. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const main=read('src/main.tsx');
const preview=read('src/components/CinematicWorkbenchPreview.tsx');
const css=read('src/components/cinematic-workbench-preview.css');
const app=read('src/App.tsx');
const data=JSON.parse(read('src/data/curriculum.v08b.json'));
for (const file of ['src/main.tsx','src/components/CinematicWorkbenchPreview.tsx']) {
  const parsed=ts.createSourceFile(file,read(file),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  assert.equal(parsed.parseDiagnostics.length,0,file+' syntax');
}
assert(main.includes("get('workbench-preview') === 'gate-b'"),'only explicit preview opt-in');
assert(main.includes('designPreview ? <CinematicWorkbenchPreview /> : <App />'),'normal production root preserved');
assert(main.includes('if (!designPreview)'), 'preview skips PWA and native Back registration');
assert(app.includes("get('classic')!=='1'"),'production/Classic routing unchanged');
assert(!app.includes('<CinematicWorkbenchPreview'), 'preview is not mounted on ordinary Home');
assert(!preview.includes('localStorage.setItem(')&&!preview.includes('localStorage.getItem('),'no localStorage in design preview');
assert(!preview.includes('indexedDB.')&&!preview.includes('frameOneLegacy'),'no course engine or database mutation in design preview');
for(const id of ['lighting','editing']){
  assert(data.lessons.some(lesson=>lesson.id===id),'canonical lesson '+id);
  assert(preview.includes("lessonById.get('"+id+"')"),'teaching text from canonical '+id);
}
assert(preview.includes('setTimeout(')&&preview.includes('clearTimeout('),'timed cut with lifecycle cleanup');
assert(preview.includes('setOrder(')&&preview.includes('Move '),'editable shot order');
assert(preview.includes('aria-pressed')&&preview.includes('aria-label'),'accessible controls');
assert(css.includes('@media(max-width:360px)'),'compact-phone layout');
assert(css.includes('prefers-reduced-motion:reduce'),'reduced motion');
assert(css.includes('.cw-preview')&&!css.includes('.site[data-v2-production'),'styles remain isolated');
console.log('PASS: workbench gate-B preview uses canonical Lighting/Editing content, no real storage, explicit opt-in route, valid TSX, isolated styles.');

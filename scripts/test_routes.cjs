/* Dependency-free smoke tests for the SPA's template/route functions and calculators.
   This is a DOM stub, not a visual browser test. */
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=path.resolve(__dirname,'..');
const fake=new Map(), listeners=new Map();
function el(id){if(!fake.has(id))fake.set(id,{innerHTML:'',textContent:'',value:'',validity:{valid:true},style:{},dataset:{},addEventListener(type,handler){listeners.set(id+':'+type,handler)},setAttribute(){},removeAttribute(){},classList:{toggle(){},remove(){}}});return fake.get(id);}
const ctx=vm.createContext({
 document:{querySelector:el,querySelectorAll:()=>[]},window:{addEventListener(){},scrollTo(){}},
 location:{hash:'#home'},localStorage:{getItem:()=>null,setItem(){}},structuredClone,Date,console,confirm:()=>false
});
for(const f of ['data.js','archive.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const result=vm.runInContext(`(() => {
 const routes = all.map(x=>x[0]);
 const documents = Object.keys(ARCHIVE.docs);
 const valid = new Set(routes.concat(documents.map(x=>'archive/'+x)));
 const missing = [];
 const duplicateIds = [];
 for(const route of routes.concat(documents.map(x=>'archive/'+x))){
   const [pageId,sub]=route.split('/');
   const html=sub?archiveDoc(sub):page[pageId]();
   if(!html||!html.includes('<h1'))missing.push('No title: '+route);
   for(const m of html.matchAll(/href="#([^"]+)"/g))if(!valid.has(m[1]))missing.push(route+' → '+m[1]);
   const ids=[...html.matchAll(/\\sid="([^"]+)"/g)].map(m=>m[1]);
   if(new Set(ids).size!==ids.length)duplicateIds.push(route);
   if(html.includes('undefined'))missing.push('Undefined output: '+route);
 }
 const orphan=documents.filter(id=>!D.notes[id]);
 return {routes:routes.length,docs:documents.length,missing,duplicateIds,orphan};
})()`,ctx);
assert.equal(result.missing.length,0,JSON.stringify(result));
assert.equal(result.duplicateIds.length,0,JSON.stringify(result));
assert.equal(result.orphan.length,0,JSON.stringify(result));
// Builder: render both size options, including every collapsed estimate and Amazon section.
const builder=vm.runInContext(`Object.keys(D.setupOptions).map(size=>{
 const html=setupComponentHTML(size);
 return {size, count:D.setupOptions[size].components.length,
  rendered:(html.match(/<details class="product-detail">/g)||[]).length,
  prices:(html.match(/class="product-budget"/g)||[]).length,
  amazon:(html.match(/class="amazon-options"/g)||[]).length,
  missing:D.setupOptions[size].components.filter(c=>componentBudget(size,c.name)[0]==="—").length,
  total:coreRanges[size], undefinedOutput:html.includes('undefined')};
})`,ctx);
for(const row of builder){
 assert.equal(row.count,15);assert.equal(row.rendered,row.count);assert.equal(row.prices,row.count);
 assert.equal(row.amazon,row.count);assert.equal(row.missing,0);assert.equal(row.undefinedOutput,false);
}
const builderHTML=vm.runInContext('page.builder()',ctx);
assert.match(builderHTML,/aria-pressed="true"/);assert.match(builderHTML,/aria-pressed="false"/);
assert.match(builderHTML,/class="budget-total"/);assert.match(builderHTML,/Stand <small>if needed/);assert.match(builderHTML,/Heater <small>if needed/);
const sizeSummary={textContent:''}, sizeComponents={innerHTML:''};
const sizeButtons=['20long','10g'].map(size=>({dataset:{setupSize:size},classList:{toggle(_,active){this.active=active}},setAttribute(name,value){this[name]=value},closest(){return sizePanel}}));
const sizePanel={querySelectorAll(){return sizeButtons},querySelector(selector){return selector==='[data-setup-summary]'?sizeSummary:sizeComponents}};
for(const button of [...sizeButtons].reverse()){
 listeners.get('#view:click')({target:{closest(){return button}}});
 assert.equal(button['aria-pressed'],'true');
 assert.equal(sizeButtons.find(b=>b!==button)['aria-pressed'],'false');
 assert.equal(sizeSummary.textContent,vm.runInContext(`D.setupOptions[${JSON.stringify(button.dataset.setupSize)}].summary`,ctx));
 assert.equal(sizeComponents.innerHTML,vm.runInContext(`setupComponentHTML(${JSON.stringify(button.dataset.setupSize)})`,ctx));
}
for(const row of builder) console.log('PASS: '+row.size+' — '+row.count+' component dropdowns, Amazon sections, budget labels; $'+row.total.join('–$'));
for(const [id,value] of Object.entries({'wc-cap':20,'wc-fill':85,'wc-percent':15,'sub-l':30,'sub-w':12,'sub-d':2,'en-filter':3,'en-light':15,'en-hours':6,'en-rate':.18,'gh-mg':140,'mix-tap':8,'mix-ro':0,'mix-goal':7,'mix-vol':3,'ev-net':17,'ev-loss':.5,'ev-tds':180}))el('#'+id).value=String(value);
vm.runInContext('updateCalcs()',ctx);
assert.equal(el('#wc-result').textContent,'2.55 gal');assert.equal(el('#sub-result').textContent,'11.8 L');assert.equal(el('#en-result').textContent,'$10.64');assert.equal(el('#mix-result').textContent,'2.63 gal tap');assert.equal(el('#ev-result').textContent,'185 ppm');
el('#mix-goal').value='9';vm.runInContext('updateCalcs()',ctx);assert.equal(el('#mix-result').textContent,'Blend not feasible');
console.log('PASS: '+result.routes+' page routes, '+result.docs+' document routes; all internal navigation and calculator examples.');

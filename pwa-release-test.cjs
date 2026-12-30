const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
function harness(){
 const handlers={},entries=new Map(),calls={requests:[],add:[],fetch:[],deleted:[],claimed:0};const scope="https://example.test/monkey/";const prefix="monkey-gestao-"+encodeURIComponent(scope)+"-";
 const cache={async addAll(requests){calls.add.push(...requests.map(r=>({url:r.url,cache:r.cache})));requests.forEach(r=>entries.set(r.url,{cached:r.url}));},match:async url=>entries.get(url),async put(url,r){entries.set(url,r)}};
 const ctx={URL,Request,fetch:async r=>{calls.fetch.push(r.url);return {ok:true,type:"basic",clone(){return this}}},caches:{open:async()=>cache,keys:async()=>[prefix+"old",prefix+"estoque-20261229","monkey-gestao-old","monkey-gestao-"+encodeURIComponent("https://example.test/outra/")+"-old","another-app"],delete:async key=>calls.deleted.push(key)},self:{registration:{scope},location:{origin:"https://example.test"},clients:{claim:async()=>calls.claimed++},addEventListener:(key,fn)=>handlers[key]=fn}};
 vm.runInNewContext(fs.readFileSync(__dirname+"/sw.js","utf8"),ctx);
 const fire=(type,request)=>{let result;handlers[type]({request,waitUntil:p=>result=p,respondWith:p=>result=p});return result};
 return {calls,entries,fire,scope,prefix};
}
test("PWA downloads fresh versioned shell and waits for clean activation",async()=>{
 const h=harness();await h.fire("install");assert.equal(h.calls.add.length,10);assert.ok(h.calls.add.every(r=>r.cache==="reload"));await h.fire("activate");assert.deepEqual(h.calls.deleted,[h.prefix+"old"]);assert.equal(h.calls.claimed,1);
});
test("PWA uses whole cached shell offline and never intercepts API, POST, foreign or unrelated paths",async()=>{
 const h=harness();await h.fire("install");
 assert.deepEqual(await h.fire("fetch",{method:"GET",url:h.scope+"ui.js?version=2"}),{cached:h.scope+"ui.js"});assert.equal(h.calls.fetch.length,0);
 for(const request of [{method:"GET",url:"https://example.test/api/state"},{method:"POST",url:h.scope},{method:"GET",url:"https://evil.test/monkey/ui.js"},{method:"GET",url:"https://example.test/unrelated"}])assert.equal(h.fire("fetch",request),undefined);
});

// Unit test for the mobile dialog's visualViewport adapter. No real keyboard or browser.
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const Core=require('./core.js');
test('mobile dialog tracks the keyboard viewport and restores normal size',()=>{
 const nodes=new Map(), docEvents={}, winEvents={}, vvEvents={}, props=new Map();
 function make(){return {innerHTML:'',textContent:'',open:false,className:'',style:{setProperty:(k,v)=>props.set(k,v),removeProperty:k=>props.delete(k)},querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},showModal(){this.open=true},close(){this.open=false},focus(){}}}
 const document={querySelector:s=>{if(s==='#import-form')return null;if(!nodes.has(s))nodes.set(s,make());return nodes.get(s)},addEventListener:(n,f)=>docEvents[n]=f};
 const viewport={height:844,offsetTop:0,scale:1,addEventListener:(n,f)=>vvEvents[n]=f};
 const window={Core:{...Core,load:()=>Core.empty()},innerWidth:390,innerHeight:844,visualViewport:viewport,addEventListener:(n,f)=>winEvents[n]=f,scrollTo(){}};
 vm.runInNewContext(fs.readFileSync(__dirname+'/ui.js','utf8'),{window,document,location:{hash:'#dashboard',protocol:'http:',hostname:'audit.invalid'},navigator:{onLine:true},console,setTimeout:()=>1,clearTimeout(){},requestAnimationFrame:f=>f(),confirm:()=>true});
 docEvents.click({target:{closest:()=>({dataset:{action:'new-client'}})}});
 assert.equal(document.querySelector('#dialog').open,true);
 assert.equal(props.get('--available-dialog-height'),'844px');
 viewport.height=365;viewport.offsetTop=21;vvEvents.resize();
 assert.equal(props.get('--available-dialog-height'),'365px');assert.equal(props.get('--available-dialog-top'),'21px');
 viewport.offsetTop=0;vvEvents.scroll();assert.equal(props.get('--available-dialog-top'),'0px');
 viewport.height=844;viewport.offsetTop=2094;vvEvents.resize();assert.equal(props.get('--available-dialog-height'),'844px');assert.equal(props.get('--available-dialog-top'),'0px','stale scrolling must not move the dialog offscreen');
 viewport.scale=1.5;vvEvents.resize();assert.equal(props.size,0,'do not fight pinch zoom');
 viewport.scale=1;window.innerWidth=844;window.innerHeight=390;viewport.height=270;winEvents.resize();assert.equal(props.get('--available-dialog-height'),'270px','landscape keyboard');
 window.innerWidth=1280;window.innerHeight=800;winEvents.resize();assert.equal(props.size,0,'do not force mobile size on desktop');
});

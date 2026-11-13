import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source = fs.readFileSync(new URL('../theme.js',import.meta.url),'utf8');
function setup({stored=null,dark=false,denied=false}={}) {
  const events={};const mediaEvents={};const storage=new Map(stored===null?[]:[['viveksd-theme',stored]]);
  const root={dataset:{}};const meta={setAttribute(k,v){this[k]=v;}};
  const media={matches:dark,addEventListener:(n,f)=>mediaEvents[n]=f};
  const window={document:{documentElement:root,querySelector:()=>meta},matchMedia:()=>media,
    localStorage:{getItem:k=>{if(denied)throw Error('Denied');return storage.get(k)||null;},setItem:(k,v)=>{if(denied)throw Error('Denied');storage.set(k,v);}},
    addEventListener:(n,f)=>events[n]=f,dispatchEvent:e=>{events[e.type]?.(e);}};
  vm.runInNewContext(source,{window,Event:class{constructor(type){this.type=type;}}});
  return {api:window.portfolioTheme,root,meta,storage,media,mediaEvents,events};
}
let x=setup({dark:true});assert.equal(x.root.dataset.theme,'dark');assert.equal(x.api.getChoice(),'system');
x.media.matches=false;x.mediaEvents.change();assert.equal(x.root.dataset.theme,'light');
x.api.setChoice('dark');assert.equal(x.storage.get('viveksd-theme'),'dark');assert.equal(x.meta.content,'#111110');
x.mediaEvents.change();assert.equal(x.root.dataset.theme,'dark');
x.api.setChoice('light');assert.equal(x.root.dataset.theme,'light');assert.equal(x.meta.content,'#f8f8f5');
x.api.setChoice('garbage');assert.equal(x.api.getChoice(),'light');
x.events.storage({key:'viveksd-theme',newValue:'dark'});assert.equal(x.root.dataset.theme,'dark');
x.events.storage({key:null,newValue:null});assert.equal(x.api.getChoice(),'system');assert.equal(x.root.dataset.theme,'light');
x=setup({stored:'light',dark:true});assert.equal(x.root.dataset.theme,'light');
x=setup({stored:'dark'});assert.equal(x.root.dataset.theme,'dark');
x=setup({stored:'invalid',dark:true});assert.equal(x.api.getChoice(),'system');assert.equal(x.root.dataset.theme,'dark');
x=setup({denied:true,dark:true});x.api.setChoice('light');assert.equal(x.root.dataset.theme,'light');
console.log('PASS: system initialization, saved preferences, OS changes, explicit override, persistence, cross-tab sync, invalid values, storage clearing and denied storage fallback.');

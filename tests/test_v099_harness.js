
const fs=require('fs'),vm=require('vm');
const mkEl=()=>{const el={style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},children:[],innerHTML:'',textContent:'',value:'',hidden:false,
 addEventListener(){},removeEventListener(){},setAttribute(){},appendChild(){},insertBefore(){},insertAdjacentHTML(){},querySelector(){return null},querySelectorAll(){return []},closest(){return null},scrollIntoView(){},remove(){}};return el;};
const els={};
const doc={getElementById:id=>els[id]||(els[id]=mkEl()),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>mkEl(),documentElement:mkEl(),body:mkEl()};
const store={};
const ctx={console,document:doc,localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]},
 location:{search:'',protocol:'https:',reload(){}},navigator:{},Notification:undefined,setInterval(){return 1},clearInterval(){},setTimeout(f){return 1},clearTimeout(){},requestAnimationFrame(f){},
 crypto:{subtle:{},getRandomValues:a=>a},confirm:()=>true,prompt:()=>'',alert(){},URL,URLSearchParams,TextEncoder,Intl,Date,Math,JSON,Set,Map,Promise,FormData:class{},fetch:async()=>({}),Image:class{},
 matchMedia:()=>({matches:false,addEventListener(){}})};
ctx.window=ctx;ctx.window.addEventListener=()=>{};ctx.window.scrollTo=()=>{};ctx.scrollY=0;
vm.createContext(ctx);
const src=fs.readFileSync('w/forma_audit/app.js','utf8').replace(/^'use strict';/m,'')+'\n'+fs.readFileSync('w/forma_audit/forma_v099.js','utf8').replace(/^'use strict';/m,'');
const tests=fs.readFileSync('/tmp/tests.js','utf8');
vm.runInContext(src+'\n;'+tests,ctx);

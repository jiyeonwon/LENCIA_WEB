import {JSDOM} from 'jsdom';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const dom=new JSDOM('<main id="app"></main><dialog id="dialog"><div id="dialog-content"></div></dialog>',{url:'http://localhost/',runScripts:'outside-only'});
const w=dom.window;w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
const fixture=[{id:'a',name:'서울 테스트 매장',region:'서울',type:'플래그십',address:'서울 성동구',hours:'11:00 – 20:00',phone:'전화 확인 중',lat:37.54,lng:127.05,preview:true},{id:'b',name:'부산 테스트 매장',region:'부산',type:'로드숍',address:'부산 부산진구',hours:'11:00 – 20:30',lat:35.15,lng:129.05,preview:true}];
w.eval(fs.readFileSync('stores.js','utf8').replace('export function createStores','function createStores')+`\nwindow.views=createStores({config:{stores:${JSON.stringify(fixture)}},esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),products:[{id:'glacier',name:'GLACIER'}],PageTitle:({label,title,subtitle})=>'<header class="page-title"><p>'+label+'</p><h1>'+title+'</h1><p>'+subtitle+'</p></header>',modal:html=>{document.querySelector('#dialog-content').innerHTML=html;document.querySelector('dialog').showModal();}});`);
const d=w.document,views=w.views;function mount(mode,id){views.cleanup();d.querySelector('#app').innerHTML=views.render(mode,id);views.bind();}
mount('list');assert.equal(d.querySelectorAll('.store-row').length,2);assert.equal(d.querySelector('footer'),null);
d.querySelector('[data-store-region="서울"]').click();assert.equal(d.querySelectorAll('.store-row').length,1);
const input=d.querySelector('#store-query');input.value='없는매장';input.dispatchEvent(new w.Event('input'));assert(d.querySelector('.store-empty'));d.querySelector('[data-store-reset]').click();assert.equal(d.querySelectorAll('.store-row').length,2);
mount('map','b');assert.match(d.querySelector('.store-detail-card h2').textContent,/부산/);d.querySelector('[data-store-select="a"]').click();assert.match(d.querySelector('.store-detail-card h2').textContent,/서울/);
d.querySelector('[data-store-type="백화점"]').click();assert(d.querySelector('.store-empty'));d.querySelector('[data-store-reset]').click();
d.querySelector('[data-store-reserve="a"]').click();assert(d.querySelector('#store-booking'));d.querySelector('#store-booking').dispatchEvent(new w.Event('submit',{cancelable:true}));assert.equal(JSON.parse(w.sessionStorage.getItem('lencia-reservation')).store,'a');assert.match(d.querySelector('#dialog-content').textContent,/접수되지 않았습니다/);
d.querySelector('[data-store-nearby]').click();assert.match(d.querySelector('#store-map-status').textContent,/위치 기능/);
views.cleanup();w.close();console.log('PASS: store region/search/type filters, no-results reset, map selection, nearby fallback and honest reservation draft.');

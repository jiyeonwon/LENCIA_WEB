import {JSDOM} from 'jsdom';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {config} from '../config.js';

const appSource=fs.readFileSync('stores.js','utf8').replace('export function createStores','function createStores')+'\n'+fs.readFileSync('booking.js','utf8').replace('export function getBookings','function getBookings').replace('export function createBooking','function createBooking')+'\n'+fs.readFileSync('app.js','utf8').replace("import {createStores} from './stores.js';",'').replace("import {createBooking,getBookings} from './booking.js';",'').replace("import {config} from './config.js';",`const config=${JSON.stringify(config)};`);
const tick=()=>new Promise(resolve=>setTimeout(resolve,15));
function mount(saved){
  const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'http://localhost/',runScripts:'outside-only'});
  const w=dom.window;
  w.scrollTo=()=>{};
  w.HTMLMediaElement.prototype.load=()=>{};
  w.HTMLMediaElement.prototype.play=()=>Promise.resolve();
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  if(saved)w.localStorage.setItem('lencia-lens-care-v1',JSON.stringify(saved));
  w.eval(appSource);
  return {w,doc:w.document};
}

const first=mount();
const {w,doc}=first;
const dialog=doc.querySelector('#dialog');
assert(dialog.open&&dialog.classList.contains('search-dialog')&&dialog.classList.contains('care-dialog'));
assert.equal(doc.querySelector('#lens-care-dialog-message').textContent,'렌즈 교체일이 3일 남았어요.');
assert(doc.querySelector('#lens-care-toggle').checked);
assert(fs.existsSync(doc.querySelector('.lens-care-dialog-product img').getAttribute('src')));
const initial=JSON.parse(w.localStorage.getItem('lencia-lens-care-v1'));
assert.equal(initial.notifiedDueDate,initial.dueDate);
doc.querySelector('[data-care-action="later"]').click();
assert(!dialog.open);
w.location.hash='/mypage';
await tick();
assert(doc.querySelector('.lens-care-card'));
assert.match(doc.querySelector('.lens-care-cycle').textContent,/1Day 권장/);
assert.equal(doc.querySelector('#lens-care-card-notice').textContent,'교체일 3일 전에 알림을 보내드려요.');
doc.querySelector('[data-care-action="open"]').click();
const toggle=doc.querySelector('#lens-care-toggle');
toggle.click();
assert.equal(JSON.parse(w.localStorage.getItem('lencia-lens-care-v1')).enabled,false);
const tomorrow=w.lensCareAddDays(w.lensCareToday(),1);
const date=doc.querySelector('#lens-care-date-input');
date.value=tomorrow;
date.dispatchEvent(new w.Event('change',{bubbles:true}));
assert.equal(doc.querySelector('#lens-care-card-date').getAttribute('datetime'),tomorrow);
assert.equal(doc.querySelector('#lens-care-dialog-message').textContent,'렌즈 교체일이 1일 남았어요.');
doc.querySelector('[data-care-action="product"]').click();
await tick();
assert.equal(w.location.hash,'#/product/amber');
assert(!dialog.open);
const disabled=JSON.parse(w.localStorage.getItem('lencia-lens-care-v1'));
w.close();

const second=mount(disabled);
assert(!second.doc.querySelector('#dialog').open,'Disabled reminder should not open on a new visit');
second.w.close();

const alreadyShown=mount({...disabled,enabled:true,notifiedDueDate:disabled.dueDate});
assert(!alreadyShown.doc.querySelector('#dialog').open,'The same due date should only auto-open once');
alreadyShown.w.close();

const dueAgain=mount({...disabled,enabled:true,notifiedDueDate:''});
assert(dueAgain.doc.querySelector('#dialog').open,'A changed due date should trigger a new reminder');
dueAgain.doc.querySelector('#dialog').dispatchEvent(new dueAgain.w.MouseEvent('click',{bubbles:true}));
assert(!dueAgain.doc.querySelector('#dialog').open,'Backdrop click should dismiss the reminder');
dueAgain.w.close();
console.log('PASS: lens care card, 1Day cycle, 3-day demo reminder, date edits, persisted toggle, single auto exposure, product CTA and backdrop dismissal.');

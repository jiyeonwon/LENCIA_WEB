import {JSDOM} from 'jsdom';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {config} from '../config.js';

const sources=fs.readFileSync('stores.js','utf8').replace('export function createStores','function createStores')+'\n'+fs.readFileSync('booking.js','utf8').replace('export function getBookings','function getBookings').replace('export function createBooking','function createBooking')+'\n'+fs.readFileSync('app.js','utf8').replace("import {createStores} from './stores.js';",'').replace("import {createBooking,getBookings} from './booking.js';",'').replace("import {config} from './config.js';",`const config=${JSON.stringify(config)};`);
const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'http://localhost/',runScripts:'outside-only'});
const w=dom.window;w.scrollTo=()=>{};w.HTMLMediaElement.prototype.load=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.eval(sources);
const d=w.document,tick=()=>new Promise(resolve=>setTimeout(resolve,20));
async function route(path){w.location.hash=path;await tick()}
if(d.querySelector('#dialog').open)d.querySelector('#dialog').close();
await route('/stores');
const storeLink=d.querySelector('[data-store-reserve="hongdae"]');assert.equal(storeLink.getAttribute('href'),'#/booking/hongdae');storeLink.click();await tick();
assert.equal(w.location.hash,'#/booking/hongdae');assert.match(d.querySelector('#booking-store-selected').textContent,/홍대/);assert.equal(d.querySelectorAll('[data-booking-product]').length,6);assert.ok(d.querySelector('.booking-select-wrap'));assert.doesNotMatch(d.querySelector('.booking-notes').textContent,/웹사이트 시연용/);assert.match(d.querySelector('#booking-time-note').textContent,/방문 날짜를 먼저/);assert.equal(d.querySelector('#booking-submit').disabled,true);assert.equal(d.querySelector('footer'),null);
const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);const date=`${tomorrow.getFullYear()}-${String(tomorrow.getMonth()+1).padStart(2,'0')}-${String(tomorrow.getDate()).padStart(2,'0')}`;
d.querySelector('[data-booking-product="amber"]').click();const dateInput=d.querySelector('#booking-date');dateInput.value=date;dateInput.dispatchEvent(new w.Event('change',{bubbles:true}));const time=d.querySelector('#booking-time');assert.equal(time.options[1].value,'11:30');time.value='12:00';time.dispatchEvent(new w.Event('change',{bubbles:true}));
const power=d.querySelector('#booking-power');power.value='-1.00';power.dispatchEvent(new w.Event('change',{bubbles:true}));d.querySelector('[data-booking-quantity="plus"]').click();assert.equal(d.querySelector('#booking-summary-total').textContent,'40,000원');
for(const [id,value] of [['booking-name','홍길동'],['booking-phone','010-1234-5678'],['booking-email','test@example.com']]){const input=d.querySelector('#'+id);input.value=value;input.dispatchEvent(new w.Event('input',{bubbles:true}))}
assert.equal(d.querySelector('#booking-submit').disabled,true);const privacy=d.querySelector('#booking-privacy');privacy.checked=true;privacy.dispatchEvent(new w.Event('change',{bubbles:true}));assert.equal(d.querySelector('#booking-submit').disabled,false);
d.querySelector('#booking-form').dispatchEvent(new w.Event('submit',{cancelable:true,bubbles:true}));await tick();assert.match(w.location.hash,/^#\/booking\/complete\/LC/);assert.match(d.querySelector('.booking-complete').textContent,/실제 매장 접수가 아닙니다/);const records=JSON.parse(w.localStorage.getItem('lencia-bookings-v1'));assert.equal(records.length,1);assert.equal(records[0].store,'hongdae');assert.equal(records[0].product,'amber');assert.equal(records[0].total,40000);
await route('/mypage');assert.match(d.querySelector('.my-record').textContent,/홍대/);assert.match(d.querySelector('.my-booking-notice').textContent,/매장 방문 정보/);await route('/mypage/reservations');assert.match(d.querySelector('.my-record').textContent,/AMBER GLOW/);
w.sessionStorage.setItem('lencia-reservation',JSON.stringify({product:'moss',power:'-2.00'}));await route('/booking');assert.equal(d.querySelector('[data-booking-product="moss"]').getAttribute('aria-pressed'),'true');assert.equal(d.querySelector('#booking-power').value,'-2.00');
console.log('PASS: store handoff, store hours, live summary, quantity and power, required consent, completed demo booking, persistence, MY PAGE and SHOP preselection.');w.close();

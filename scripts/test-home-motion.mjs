import {JSDOM} from 'jsdom';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {config} from '../config.js';

const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'http://localhost/',runScripts:'outside-only'});
const w=dom.window;
w.scrollTo=()=>{};
w.matchMedia=()=>({matches:false});
w.requestAnimationFrame=callback=>callback();
w.HTMLElement.prototype.getBoundingClientRect=()=>({top:1500,bottom:1600});
w.HTMLMediaElement.prototype.load=()=>{};
w.HTMLMediaElement.prototype.play=()=>Promise.resolve();
w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
w.HTMLDialogElement.prototype.close=function(){this.open=false};
const observers=[];
w.IntersectionObserver=class{
  constructor(callback){this.callback=callback;this.targets=new Set();observers.push(this)}
  observe(target){this.targets.add(target)}
  unobserve(target){this.targets.delete(target)}
  disconnect(){this.targets.clear()}
  enter(target){assert(this.targets.has(target));this.callback([{target,isIntersecting:true}])}
};
w.eval(fs.readFileSync('stores.js','utf8').replace('export function createStores','function createStores')+'\n'+fs.readFileSync('booking.js','utf8').replace('export function getBookings','function getBookings').replace('export function createBooking','function createBooking')+'\n'+fs.readFileSync('app.js','utf8').replace("import {createStores} from './stores.js';",'').replace("import {createBooking,getBookings} from './booking.js';",'').replace("import {config} from './config.js';",`const config=${JSON.stringify(config)};`));
const doc=w.document;
const section=doc.querySelector('.collection');
const observer=observers.at(-1);
assert(section.classList.contains('home-motion-ready'));
assert(!section.classList.contains('is-visible'));
assert.equal(section.querySelectorAll('[data-home-reveal].is-visible').length,0,'Home load must not reveal the collection');
assert.equal(observer.targets.size,8,'Title elements, each product, and CTA are observed separately');
observer.enter(section.querySelector('.collection-label'));
assert(section.querySelector('.collection-label').classList.contains('is-visible'));
assert(!section.querySelector('.collection h1').classList.contains('is-visible'));
observer.enter(section.querySelector('.collection h1'));
observer.enter(section.querySelector('.collection-sub'));
for(const item of section.querySelectorAll('.collection-item')){
  observer.enter(item);
  assert.equal(item.querySelectorAll('[data-home-reveal].is-visible').length,3);
}
assert(!section.querySelector('.collection-button').classList.contains('is-visible'));
observer.enter(section.querySelector('.collection-button'));
assert.equal(section.querySelectorAll('[data-home-reveal].is-visible').length,16);
assert.equal(observer.targets.size,0,'Revealed targets must not replay');
w.location.hash='#/shop';
w.dispatchEvent(new w.HashChangeEvent('hashchange'));
w.location.hash='#/';
w.dispatchEvent(new w.HashChangeEvent('hashchange'));
assert.equal(doc.querySelectorAll('[data-home-reveal].is-visible').length,0,'Returning home must reset reveal state');
assert.equal(observers.at(-1).targets.size,8);
const items=[...doc.querySelectorAll('.home-page .collection-item')];
assert(items.every(item=>!item.classList.contains('is-selected')),'Lens circles start without a selected highlight');
items[1].click();
assert.equal(items.filter(item=>item.classList.contains('is-selected')).length,1,'Only the clicked lens is highlighted');
assert(items[1].classList.contains('is-selected'));
w.location.hash=items[1].getAttribute('href');
assert.equal(w.location.hash,'#/product/honey-month','Lens navigation is preserved');
w.dispatchEvent(new w.HashChangeEvent('hashchange'));
w.location.hash='#/';
w.dispatchEvent(new w.HashChangeEvent('hashchange'));
const returned=[...doc.querySelectorAll('.home-page .collection-item')];
assert(returned[1].classList.contains('is-selected'),'The clicked lens stays selected when returning home');
assert.equal(returned.filter(item=>item.classList.contains('is-selected')).length,1);
const css=fs.readFileSync('styles.css','utf8');
assert.match(css,/\.home-page \.collection-item>div\s*\{[^}]*background:transparent/);
assert.match(css,/\.home-page \.collection-item\.is-selected>div\s*\{[^}]*background:/);
assert.match(css,/-webkit-mask-image:radial-gradient\(circle closest-side at center,#000 68%,transparent 72%\)/);
console.log('PASS: Home collection reveals only after each observed region enters; returning home resets the motion.');
w.close();

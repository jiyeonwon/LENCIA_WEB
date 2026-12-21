import {config} from './config.js';
import {createStores} from './stores.js';
import {createBooking,getBookings} from './booking.js';
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=(name,ext='png')=>`assets/${ext==='svg'?'icons':'images'}/${name}.${ext}`;
const icon=(name,cls='')=>`<img class="icon ${cls}" src="${asset('0-'+name,'svg')}" alt="">`;
const products=[
  {id:'glacier',name:'GLACIER 블루 그레이',diameter:'13.2',price:'25,000',rating:'5.0',reviews:'2,302',likes:'27,673',puscon:true,isNew:true,category:'원데이',cycle:'1Day 권장',pack:'10P',wearImage:'0-imgUnknown141',lensImage:'0-imgChatGpt2026112407071011',detailImages:['day-glacier-model-1','day-glacier-model-2','day-glacier-model-3','0-imgUnknown141','0-imgChatGpt2026112407071011']},
  {id:'haze',name:'HAZE MUSE 라벤더',diameter:'13.2',price:'25,000',rating:'4.8',reviews:'1,921',likes:'18,641',puscon:true,isNew:true,category:'원데이',cycle:'1Day 권장',pack:'10P',wearImage:'0-imgUnknown142',lensImage:'0-imgChatGpt2026112407071012',detailImages:['day-haze-model-1','day-haze-model-2','day-haze-model-3','0-imgUnknown142','0-imgChatGpt2026112407071012']},
  {id:'amber',name:'AMBER GLOW 브라운',diameter:'13.2',price:'20,000',rating:'5.0',reviews:'5,822',likes:'52,162',puscon:true,isNew:false,category:'원데이',cycle:'1Day 권장',pack:'10P',wearImage:'0-imgUnknown143',lensImage:'0-imgChatGpt2026112407071013',detailImages:['day-amber-model-1','day-amber-model-2','day-amber-model-3','0-imgUnknown143','0-imgChatGpt2026112407071013']},
  {id:'coco',name:'COCO MELLOW 모카',diameter:'13.2',price:'20,000',rating:'4.9',reviews:'6,092',likes:'57,325',puscon:true,isNew:false,category:'원데이',cycle:'1Day 권장',pack:'10P',wearImage:'0-imgUnknown144',lensImage:'0-imgChatGpt2026112407071014',detailImages:['day-coco-model-1','day-coco-model-2','0-imgUnknown144','0-imgChatGpt2026112407071014']},
  {id:'dusk',name:'DUSK SATIN 블랙',diameter:'13.2',price:'20,000',rating:'5.0',reviews:'7,302',likes:'47,673',puscon:false,isNew:false,category:'원데이',cycle:'1Day 권장',pack:'10P',wearImage:'0-imgUnknown145',lensImage:'0-imgChatGpt2026112407071015',detailImages:['day-dusk-model-1','day-dusk-model-2','0-imgUnknown145','0-imgChatGpt2026112407071015']},
  {id:'moss',name:'MOSS VEIL 올리브',diameter:'13.2',price:'25,000',rating:'4.7',reviews:'1,206',likes:'12,673',puscon:false,isNew:false,category:'원데이',cycle:'1Day 권장',pack:'10P',wearImage:'0-imgUnknown146',lensImage:'0-imgChatGpt2026112407071016',detailImages:['day-moss-model-1','day-moss-model-2','0-imgUnknown146','0-imgChatGpt2026112407071016']},
  {id:'sage-month',name:'SAGE DEW',diameter:'13.1',price:'25,000',rating:'4.8',reviews:'206',likes:'2,613',puscon:false,isNew:false,category:'한달용',cycle:'1Month 권장',pack:'2P',wearImage:'month-sage-wear',lensImage:'month-sage-lens',detailImages:['month-sage-model-1','month-sage-model-2','month-sage-model-3','month-sage-wear','sage-dew-1200']},
  {id:'honey-month',name:'HONEY DEW',diameter:'13.1',price:'25,000',rating:'4.9',reviews:'512',likes:'913',puscon:false,isNew:false,category:'한달용',cycle:'1Month 권장',pack:'2P',wearImage:'month-honey-wear',lensImage:'month-honey-lens',detailImages:['month-honey-model-2','month-honey-model-1','month-honey-wear','honey-dew-1200']},
  {id:'mocha-month',name:'MOCHA DEEP',diameter:'13.3',price:'30,000',rating:'5.0',reviews:'256',likes:'1,830',puscon:false,isNew:false,category:'한달용',cycle:'1Month 권장',pack:'2P',wearImage:'month-mocha-wear',lensImage:'month-mocha-lens',detailImages:['month-mocha-model-1','month-mocha-model-2','month-mocha-wear','mocha-deep-1200']},
  {id:'ash-month',name:'ASH DEEP',diameter:'13.3',price:'30,000',rating:'4.7',reviews:'184',likes:'1,102',puscon:false,isNew:false,category:'한달용',cycle:'1Month 권장',pack:'2P',wearImage:'month-ash-wear',lensImage:'month-ash-lens',detailImages:['month-ash-model-1','month-ash-model-2','month-ash-model-3','month-ash-wear','ash-deep-1200']}
].map((p,i)=>({...p,i}));
const productWearAsset=p=>asset(p.wearImage||'0-imgUnknown14'+(p.i+1));
const productLensAsset=p=>asset(p.lensImage||'0-imgChatGpt202611240707101'+(p.i+1));
let filter='원데이',query='',stream=null,tryOnFaceLandmarker=null,tryOnFrame=0,tryOnScale=1,tryOnModelLandmarks=null,tryOnModelImage=null,tryOnLensImage=null,tryOnLensId='glacier',tryOnDefaultModel=true,tryOnResizeObserver=null,tryOnTextureCache=new Map();const tryOnWornImages=new Map();const TRYON_WORN_ALIGNMENT={coco:{scale:1.05,x:-4,y:-1}};const saved=()=>{try{return JSON.parse(localStorage.getItem('lencia-likes')||'[]')}catch{return []}};
const header=()=>`<header class="header"><div class="wrap header-inner"><a class="logo" href="#/" aria-label="LENCIA 홈">LENCIA</a><nav class="nav" aria-label="주 메뉴">${[['','HOME'],['shop','SHOP'],['try-on','TRY ON'],['stores','STORES'],['about','ABOUT']].map(([p,n])=>`<a href="#/${p}">${n}</a>`).join('')}</nav><div class="header-actions"><button data-action="search" aria-label="상품 검색">${icon('imgIconSearch')}</button><button data-action="account" aria-label="저장한 렌즈">${icon('imgIconUser')}</button></div></div></header>`;
const footer=(homeFooter=false)=>`<footer class="${homeFooter?'footer--brand':''}"><div class="wrap"><div class="footer-links"><button data-info="공지사항">공지사항</button><button data-info="FAQ">FAQ</button><a href="mailto:contact@lencia.co.kr">1:1 문의</a></div><div class="footer-middle">${homeFooter?`<div class="footer-info"><h2 class="footer-info-title">CS CENTER</h2><div class="footer-details"><p>TEL. 1599-0000</p><p>가맹문의. 010-0000-0000</p><p>평일 09:00 – 18:00</p><p>SAT. SUN. HOLIDAY OFF</p></div></div><div class="footer-info"><h2 class="footer-info-title">COMPANY INFO</h2><div class="footer-details"><p>COMPANY. (주)LENCIA</p><p>ADDRESS. 서울특별시 성동구 연무장길 27</p><p>E-MAIL. <a href="mailto:contact@lencia.co.kr">contact@lencia.co.kr</a></p></div></div>`:`<div><p>고객센터 1599-0000</p><p>가맹문의 010-0000-0000</p><p class="hours">상담시간 평일 09:00 ~ 18:00 주말 및 공휴일 휴무</p></div><div><p>사업자 정보</p><p class="company">상호명 (주)LENCIA<br>주소 서울특별시 성동구 연무장길 27<br>이메일 <a href="mailto:contact@lencia.co.kr">contact@lencia.co.kr</a></p></div>`}<div class="social"><button data-action="instagram" aria-label="Instagram"><span class="instagram"><img class="ig-dot" src="${asset('instagram-dot','svg')}" alt=""><img class="ig-ring" src="${asset('instagram-ring','svg')}" alt=""></span></button><a aria-label="문의 이메일" href="mailto:contact@lencia.co.kr"><img src="${asset('message','svg')}" alt=""></a></div></div><div class="legal"><p>${['이용약관','개인정보처리방침','위치기반 서비스 이용약관'].map(t=>`<button data-info="${t}">${t}</button>`).join('　|　')}</p><p>© LENCIA All rights reserved.</p></div></div></footer>`;
const tags=p=>`<div class="tags">${p.puscon?'<span>베스트</span>':''}${p.isNew?'<span class="new">신제품</span>':''}</div>`;
const stats=p=>`<div class="stats"><span>${icon('imgStarOutline')}${p.rating} (${p.reviews})</span><button data-like="${p.id}" aria-label="${esc(p.name)} 찜" aria-pressed="${saved().includes(p.id)}">${icon('imgIconHeart')}<span>${p.likes}</span></button></div>`;
const photo=p=>`<div class="product-photo"><img class="eye" src="${productWearAsset(p)}" alt="${esc(p.name)} 착용 이미지"><img class="lens" src="${productLensAsset(p)}" alt="">${p.puscon?`<span class="puscon-mark"><img src="${asset('puscon-icon')}" alt="PUSCON"></span>`:''}<button class="product-favorite" type="button" data-like="${p.id}" aria-label="${esc(p.name)} 찜" aria-pressed="${saved().includes(p.id)}">${icon('imgIconHeart')}</button></div>`;
const card=p=>`<article class="product"><a href="#/product/${p.id}">${photo(p)}</a><div class="product-copy"><a href="#/product/${p.id}"><h2>${p.name} (${p.pack})</h2><p class="spec">${p.diameter}mm (${p.cycle})</p></a><p class="price">${p.price}원</p>${stats(p)}${tags(p)}</div></article>`;
const filters=()=>`<div class="filters"><div class="filter-options">${['원데이','한달용','장기 착용','난시 렌즈','축고정 렌즈','투명 렌즈'].map(t=>`<button class="filter ${filter===t?'selected':''}" data-filter="${t}" aria-pressed="${filter===t}">${t}</button>`).join('')}</div><button class="all" data-action="all">전체보기${icon('imgIconChevronRight')}</button></div>`;
function PageTitle({label,title,subtitle=''}){return `<header class="page-title${subtitle?'':' page-title--no-subtitle'}"><div class="page-title-copy"><p class="page-title-label">${esc(label)}</p><h1>${esc(title)}</h1>${subtitle?`<p class="page-title-subtitle">${esc(subtitle)}</p>`:''}</div></header>`}
const shopHead=()=>PageTitle({label:'SHOP',title:'LENCIA BEST LENS',subtitle:'LENCIA의 베스트 렌즈를 만나보세요.'})+filters();
function home(){return `<div class="home"><section class="film" aria-label="브랜드 필름">${config.brandFilm?`<video src="${esc(config.brandFilm)}" autoplay muted loop playsinline preload="auto" aria-label="LENCIA 브랜드 필름"></video>`:'<p>브랜드필름 영상</p>'}</section><div class="home-lower"><main id="main" class="wrap"><section class="collection" aria-labelledby="collection-title"><p class="collection-label" data-home-reveal>COLLECTION</p><h1 id="collection-title" data-home-reveal>EXPLORE THE COLLECTION</h1><p class="collection-sub" data-home-reveal>새로운 컬러를 지금 만나보세요</p><div class="collection-grid">${[['sage-month','SAGE DEW','13.1','sage'],['honey-month','HONEY DEW','13.1','honey'],['mocha-month','MOCHA DEEP','13.3','mocha'],['ash-month','ASH DEEP','13.3','ash']].map(([id,name,d,image])=>`<a href="#/product/${id}" class="collection-item"><div data-home-reveal><img src="${asset(image)}" width="1254" height="1254" alt="${name} 렌즈"></div><h2 data-home-reveal>${name}</h2><p data-home-reveal>${d}mm</p></a>`).join('')}</div><a class="collection-button" href="#/shop/month" data-home-reveal>View Collection</a></section></main>${footer(true)}</div></div>`}

function shop(){const list=products.filter(p=>(filter==='전체'||p.category===filter)&&p.name.toLowerCase().includes(query.toLowerCase()));return `<main id="main" class="wrap shop-main">${shopHead()}${query?`<p class="search-summary">검색: ${esc(query)} <button data-action="all">초기화</button></p>`:''}<div class="products">${list.map(card).join('')||'<p class="empty">등록된 상품이 없습니다. 전체보기를 선택해 주세요.</p>'}</div></main>`}
function detail(id){const p=products.find(p=>p.id===id)||products[0];const isMonth=p.category==='한달용';const isMochaMonth=Array.isArray(p.detailImages);const gallery=isMochaMonth?p.detailImages.map((src,index)=>{const modelImageCount=p.detailImages.length-2;return {src,alt:index<modelImageCount?`${p.name} 모델 이미지 ${index+1}`:index===modelImageCount?`${p.name} 눈 착용 이미지`:`${p.name} 렌즈 이미지`}}):isMonth?[{src:p.wearImage,alt:p.name+' 착용 이미지'},{src:p.lensImage,alt:p.name+' 렌즈 이미지'}]:[{src:'1-imgUnknown372',alt:'모델 착용 이미지'},{src:p.wearImage,alt:p.name+' 착용 이미지'},{src:p.lensImage,alt:p.name+' 렌즈 이미지'},{src:'sage',alt:'렌즈 패키지 이미지'}];const imageCount=isMochaMonth?gallery.length:(isMonth?gallery.length:2);const initial=gallery[0];const galleryClass=isMochaMonth?' detail-image--mocha':'';const imageButtonAttrs=' data-action="gallery"';const prevButton=isMochaMonth?`<button class="gallery-arrow gallery-prev" data-gallery-step="-1" aria-label="이전 이미지">‹</button>`:`<button class="gallery-arrow gallery-prev" data-detail-image="${asset(gallery[0].src)}" aria-label="이전 이미지">‹</button>`;const nextButton=isMochaMonth?`<button class="gallery-arrow gallery-next" data-gallery-step="1" aria-label="다음 이미지">›</button>`:`<button class="gallery-arrow gallery-next" data-action="gallery" aria-label="다음 이미지">›</button>`;return `<main id="main" class="wrap detail-main"><div class="detail-breadcrumb"><a class="back" href="#/shop" aria-label="상품 목록으로"><img src="${asset('1-imgIconChevronLeft','svg')}" alt=""></a><span>SHOP</span><i>›</i><span>컬러렌즈</span><i>›</i><span>${esc(p.name)} (${p.pack})</span></div><section class="detail-layout"><div class="detail-gallery"><div class="detail-image${galleryClass}"${isMochaMonth?' data-gallery="mocha-month" data-gallery-index="0"':''}><button${imageButtonAttrs} aria-label="상품 이미지 전환"><img id="model" src="${asset(initial.src)}" alt="${initial.alt}" fetchpriority="high" decoding="async"></button>${prevButton}${nextButton}<span class="image-count">1 / ${imageCount}</span></div><div class="detail-thumbs">${gallery.map((g,i)=>`<button class="detail-thumb${i===0?' is-active':''}" type="button" data-detail-image="${asset(g.src)}" data-image-alt="${esc(g.alt)}" data-image-count="${i+1} / ${gallery.length}"${isMochaMonth?` data-gallery-index="${i}"`:''} aria-label="${esc(g.alt)}"><img src="${asset(g.src)}" alt="" loading="eager" decoding="async"></button>`).join('')}</div></div><div class="detail-copy">${tags(p)}<h1>${p.name} (${p.pack})</h1>${stats(p)}<p class="detail-price">${p.price}원</p><div class="detail-rule"></div><dl><dt>착용 권장 주기</dt><dd>${p.cycle}</dd><dt>포장 단위</dt><dd>${p.pack}</dd><dt>그래픽 직경</dt><dd>${p.diameter}mm</dd><dt>도수범위</dt><dd>0.00 ~ -8.00</dd><dt>재질</dt><dd>MPC</dd></dl><form id="reservation"><div class="power"><label for="power">도수 옵션</label><select id="power" required><option value="">옵션을 선택해주세요</option>${Array.from({length:33},(_,i)=>`<option>${(-i*.25).toFixed(2)}</option>`).join('')}</select></div><div class="detail-actions"><a class="btn" href="#/try-on/${p.id}">가상 피팅</a><button class="btn primary" type="submit" data-product="${p.id}">구매 예약</button></div></form><div class="reservation-note"><h3>렌즈 착용 안내사항</h3><p>· 온라인 구매 전 오프라인 매장에서 컬러와 피팅을 먼저 확인해보세요.<br>· 의료기기가 아닌 콘택트렌즈용 제품으로 개인별 도수 확인이 필요합니다.<br>· 오랜 시간 착용은 개인의 눈 상태에 따라 불편함이 있을 수 있습니다.</p></div></div></section></main>`}
function tryOn(id='glacier'){
  const selected=products.find(p=>p.id===id)||products[0];
  tryOnLensId=selected.id;
  const lens=p=>productLensAsset(p);
  const visibleProducts=selected.category==='한달용'?[...products.slice(0,6),selected]:products.slice(0,6);
  const cards=visibleProducts.map(p=>`<button type="button" class="tryon-lens-card ${p.id===selected.id?'is-selected':''}" data-preview="${p.id}" aria-pressed="${p.id===selected.id}"><span class="tryon-lens-image"><img src="${lens(p)}" alt=""></span><strong>${esc(p.name.split(' ')[0])}</strong><small>${p.diameter}mm</small></button>`).join('');
  return `<main id="main" class="tryon-page"><div class="wrap page-title-wrap">${PageTitle({label:'TRY ON',title:'VIRTUAL TRY-ON',subtitle:'LENCIA의 렌즈를 가상으로 착용해 보세요.'})}</div><div class="wrap tryon-wrap"><section class="tryon-workspace" data-selected="${selected.id}"><div class="tryon-preview-column"><div class="tryon-mode-tabs" role="tablist" aria-label="미리보기 모드"><button type="button" class="tryon-mode is-active" data-tryon-mode="model" role="tab" aria-selected="true">모델 이미지</button><button type="button" class="tryon-mode" data-tryon-mode="camera" role="tab" aria-selected="false">카메라</button></div><div class="tryon-stage-shell"><div class="tryon-stage" id="tryon-stage" style="--tryon-scale:1"><div class="tryon-base-layer"><img id="tryon-model" src="${asset('1-imgUnknown372')}" alt="LENCIA 모델 미리보기"></div><div class="tryon-camera-layer" hidden><video id="tryon-camera" autoplay muted playsinline></video></div><div class="tryon-after-layer" id="tryon-after-layer"><img id="tryon-after-model" src="${asset('1-imgUnknown372')}" alt="선택한 렌즈 적용 미리보기" hidden><canvas id="tryon-canvas" aria-label="홍채 랜드마크 기반 렌즈 합성 미리보기"></canvas><video id="tryon-camera-after" autoplay muted playsinline hidden></video><span class="tryon-eye tryon-eye-a"><img id="tryon-lens-a" src="${lens(selected)}" alt=""></span><span class="tryon-eye tryon-eye-b"><img id="tryon-lens-b" src="${lens(selected)}" alt=""></span></div><div class="tryon-divider" id="tryon-divider"><button type="button" aria-label="비교 위치 이동">↔</button></div><span class="tryon-label tryon-label-before">BEFORE</span><span class="tryon-label tryon-label-after">AFTER</span></div></div><div class="tryon-compare-controls"><label class="tryon-range-label" for="tryon-slider">비교 위치</label><input id="tryon-slider" type="range" min="0" max="100" value="50" aria-label="착용 전후 비교 위치"><button type="button" class="tryon-tool" data-tryon-action="zoom-out" aria-label="미리보기 축소">−</button><span class="tryon-zoom" id="tryon-zoom">100%</span><button type="button" class="tryon-tool" data-tryon-action="zoom-in" aria-label="미리보기 확대">＋</button><button type="button" class="tryon-tool" data-tryon-action="fullscreen" aria-label="전체 화면">□</button></div><div class="tryon-footer-actions"><label class="tryon-toggle"><input id="tryon-toggle" type="checkbox" checked><span aria-hidden="true"></span><b>적용 전후 비교</b></label><div class="tryon-action-group"><button type="button" class="tryon-outline-action" data-tryon-action="save">저장</button><button type="button" class="tryon-outline-action" data-tryon-action="share">공유</button></div></div></div><aside class="tryon-lens-panel"><div class="tryon-panel-intro"><p class="page-eyebrow">COLOR LENSES</p><h2>나에게 맞는 컬러를 찾아보세요.</h2><p id="preview-label" aria-live="polite">${esc(selected.name)}</p></div><div class="tryon-filter-row" role="tablist" aria-label="렌즈 카테고리"><button type="button" class="is-selected">전체</button><button type="button">원데이</button><button type="button">한달용</button><button type="button">투명 렌즈</button></div><div class="tryon-lens-grid">${cards}</div><div class="tryon-panel-links"><a class="tryon-link" id="tryon-detail-link" href="#/product/${selected.id}">상품 상세 보기</a><a class="tryon-link tryon-link-primary" id="tryon-reserve-link" href="#/product/${selected.id}">매장 구매 예약</a></div><p class="tryon-note">카메라 모드는 브라우저 권한이 필요합니다. 사용할 수 없는 경우 모델 이미지로 자동 전환됩니다.</p></aside></section></div></main>`;
}
function about(){return `<main id="main" class="about-page" aria-label="ABOUT LENCIA"><div class="about-pdf" data-pdf-src="assets/pdf/lencia-portfolio.pdf"><p class="about-pdf-status" role="status">포트폴리오를 불러오는 중입니다.</p></div></main>`}
let cleanupAboutPdf=()=>{};
async function initAboutPdf(){
  const host=$('.about-pdf');
  if(!host||typeof window==='undefined')return;
  if(typeof window.matchMedia==='function'&&window.matchMedia('(max-width: 767px)').matches){
    // Mobile Safari can silently drop paint operations on the 38,300pt PDF page.
    // Serve exact, lossless crops of that page at its native 1,920px width instead.
    const pageWidth=1920,pageHeight=38300,namingStart=7195,namingEnd=8000,packageStart=19787,packageEnd=22504;
    const packageHeight=pageWidth*941/1672;
    const removedHeight=(namingEnd-namingStart-804)+(packageEnd-packageStart-packageHeight);
    const contentHeight=pageHeight-removedHeight;
    const fragment=document.createDocumentFragment();
    const addImage=(src,alt,width,height,cls='about-pdf-mobile-slice')=>{const img=document.createElement('img');img.className=cls;img.src=src;img.alt=alt;img.width=width;img.height=height;img.decoding='async';fragment.appendChild(img)};
    const addSlices=(start,end)=>{for(let top=start;top<end;top+=1600)addImage(`assets/pdf/mobile/portfolio-${top}.png`,`LENCIA 포트폴리오 ${Math.floor(top/1600)+1}`,pageWidth,Math.min(1600,end-top))};
    addSlices(0,namingStart);
    addImage('assets/images/about-brand-naming.png','LENCIA 브랜드 네이밍',pageWidth,804,'about-pdf-brand-naming');
    addSlices(namingEnd,packageStart);
    addImage('assets/images/about-package-hand.png','손으로 든 LENCIA GLACIER 렌즈 패키지',1672,941,'about-pdf-package-hand');
    addSlices(packageEnd,pageHeight);
    const video=(cls,src,label,top)=>{const el=document.createElement('video');el.className=cls;el.src=src;el.autoplay=true;el.loop=true;el.muted=true;el.defaultMuted=true;el.playsInline=true;el.controls=false;el.setAttribute('playsinline','');el.setAttribute('aria-label',label);el.style.top=`${top/contentHeight*100}%`;fragment.appendChild(el)};
    video('about-pdf-logo-motion','assets/video/lencia-logo-stroke-reveal.mp4','LENCIA 로고 모션 영상',5860);
    video('about-pdf-reels','assets/video/lencia-reels.mp4','LENCIA Reels 영상',.9295*pageHeight-removedHeight);
    host.replaceChildren(fragment);
    host.querySelectorAll('video').forEach(el=>el.play().catch(()=>{}));
    cleanupAboutPdf=()=>{};
    return;
  }
  if(typeof IntersectionObserver==='undefined'||typeof ResizeObserver==='undefined')return;
  let cancelled=false,observer=null,resizeObserver=null,resizeTimer=0,renderedWidth=0;
  cleanupAboutPdf=()=>{cancelled=true;observer?.disconnect();resizeObserver?.disconnect();clearTimeout(resizeTimer)};
  try{
    const pdfjs=await import('./assets/vendor/pdfjs/pdf.min.mjs');
    if(cancelled||!host.isConnected)return;
    pdfjs.GlobalWorkerOptions.workerSrc='./assets/vendor/pdfjs/pdf.worker.min.mjs';
    const pdf=await pdfjs.getDocument({url:host.dataset.pdfSrc,rangeChunkSize:262144,disableAutoFetch:false,disableStream:false}).promise;
    const page=await pdf.getPage(1);
    const baseViewport=page.getViewport({scale:1});
    const reels=document.createElement('video');
    reels.className='about-pdf-reels';reels.src='assets/video/lencia-reels.mp4';reels.autoplay=true;reels.loop=true;reels.muted=true;reels.defaultMuted=true;reels.playsInline=true;reels.controls=false;reels.setAttribute('playsinline','');reels.setAttribute('aria-label','LENCIA Reels 영상');
    const logoMotion=document.createElement('video');
    logoMotion.className='about-pdf-logo-motion';logoMotion.src='assets/video/lencia-logo-stroke-reveal.mp4';logoMotion.autoplay=true;logoMotion.loop=true;logoMotion.muted=true;logoMotion.defaultMuted=true;logoMotion.playsInline=true;logoMotion.controls=false;logoMotion.setAttribute('playsinline','');logoMotion.setAttribute('aria-label','LENCIA 로고 모션 영상');
    const renderChunks=()=>{
      if(cancelled||!host.isConnected)return;
      const width=Math.max(1,host.clientWidth),pixelRatio=Math.min(window.devicePixelRatio||1,2),scale=width/baseViewport.width;
      if(width===renderedWidth)return;
      renderedWidth=width;
      // Replace the dieline and cropped package photo with the full original photo.
      const namingStart=7195,namingEnd=8000,namingHeight=804;
      const packageStart=19787,packageEnd=22504,packageHeight=baseViewport.width*941/1672;
      const namingShift=namingEnd-namingStart-namingHeight;
      const removedHeight=namingShift+packageEnd-packageStart-packageHeight;
      const pageHeight=(baseViewport.height-removedHeight)*scale,chunkHeight=1800,rendered=new Map();
      observer?.disconnect();host.replaceChildren();host.style.setProperty('--about-pdf-height',`${pageHeight}px`);
      const chunks=[];
      for(const segment of [{start:0,end:namingStart*scale,shift:0},{start:(namingStart+namingHeight)*scale,end:(packageStart-namingShift)*scale,shift:namingShift*scale,image:'naming'},{start:(packageStart-namingShift+packageHeight)*scale,end:pageHeight,shift:removedHeight*scale,image:'package'}]){
        if(segment.image==='naming'){
          const namingImage=document.createElement('img');
          namingImage.className='about-pdf-brand-naming';namingImage.src='assets/images/about-brand-naming.png';namingImage.alt='LENCIA 브랜드 네이밍';namingImage.decoding='async';host.appendChild(namingImage);
        }
        if(segment.image==='package'){
          const packageImage=document.createElement('img');
          packageImage.className='about-pdf-package-hand';packageImage.src='assets/images/about-package-hand.png';packageImage.alt='손으로 든 LENCIA GLACIER 렌즈 패키지';packageImage.decoding='async';host.appendChild(packageImage);
          const seam=document.createElement('span');seam.className='about-pdf-package-seam';seam.setAttribute('aria-hidden','true');seam.style.top=`${segment.start-1}px`;host.appendChild(seam);
        }
        for(let top=segment.start;top<segment.end;top+=chunkHeight){
          const height=Math.min(chunkHeight,segment.end-top),canvas=document.createElement('canvas');
          canvas.className='about-pdf-canvas';canvas.dataset.index=String(chunks.length);canvas.width=Math.max(1,Math.round(width*pixelRatio));canvas.height=Math.max(1,Math.round(height*pixelRatio));canvas.style.width='100%';canvas.style.height=`${height}px`;canvas.setAttribute('aria-label',`LENCIA 포트폴리오 ${chunks.length+1}`);host.appendChild(canvas);chunks.push({canvas,sourceTop:top+segment.shift,height});
        }
      }
      reels.style.top=`${(0.9295*baseViewport.height-removedHeight)/(baseViewport.height-removedHeight)*100}%`;
      logoMotion.style.top=`${5860*scale}px`;
      host.appendChild(logoMotion);
      host.appendChild(reels);
      logoMotion.play().catch(()=>{});
      reels.play().catch(()=>{});
      let renderQueue=Promise.resolve();
      const renderChunk=chunk=>{
        if(cancelled||rendered.has(chunk.canvas)||!chunk.canvas.isConnected)return renderQueue;
        rendered.set(chunk.canvas,true);
        renderQueue=renderQueue.then(async()=>{
          if(cancelled||!chunk.canvas.isConnected)return;
          const viewport=page.getViewport({scale:scale*pixelRatio});
          try{await page.render({canvasContext:chunk.canvas.getContext('2d',{alpha:false}),viewport,transform:[1,0,0,1,0,-chunk.sourceTop*pixelRatio]}).promise}catch(error){rendered.delete(chunk.canvas);if(error?.name!=='RenderingCancelledException')console.warn('ABOUT PDF chunk render failed',error)}
        }).catch(error=>{rendered.delete(chunk.canvas);if(error?.name!=='RenderingCancelledException')console.warn('ABOUT PDF chunk render failed',error)});
        return renderQueue;
      };
      observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)renderChunk(chunks[Number(entry.target.dataset.index)])}),{rootMargin:'1200px 0px'});
      chunks.forEach(chunk=>observer.observe(chunk.canvas));
      chunks.slice(0,2).forEach(renderChunk);
    };
    renderChunks();
    resizeObserver=new ResizeObserver(()=>{if(host.clientWidth===renderedWidth)return;clearTimeout(resizeTimer);resizeTimer=setTimeout(renderChunks,180)});
    resizeObserver.observe(host);
  }catch(error){if(!cancelled)console.warn('ABOUT PDF unavailable',error)}
}
function collection(id){const i=['sage','honey','mocha','ash'].indexOf(id);const names=['SAGE DEW','HONEY DEW','MOCHA DEEP','ASH DEEP'];return `<main id="main" class="wrap auxiliary"><h1>${names[i]||'COLLECTION'}</h1><img class="collection-single" src="${asset(id)}" alt="${names[i]||''}"><p>${i<2?'13.1':'13.3'}mm</p><a class="btn" href="#/shop">전체 렌즈 보기</a></main>`}
const LENS_CARE_KEY='lencia-lens-care-v1';
const LENS_CARE_PRODUCT_KEY='lencia-lens-care-product';
let LENS_CARE_CYCLE='1Day 권장';
const lensCareProduct=()=>{let id='amber';try{id=localStorage.getItem(LENS_CARE_PRODUCT_KEY)||id}catch{}const product=products.find(p=>p.id===id)||products.find(p=>p.id==='amber');LENS_CARE_CYCLE=product?.cycle||'1Day 권장';return product};
const lensCareCycle=()=>lensCareProduct()?.cycle||'1Day 권장';
const lensCareDefaultDays=()=>lensCareProduct()?.category==='한달용'?30:3;
const lensCareImage=()=>productLensAsset(lensCareProduct());
const lensCareCalendar='<span class="lens-care-calendar" aria-hidden="true"></span>';
const lensCareBell='<svg class="lens-care-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const lensCareInfo='<svg class="lens-care-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
function lensCareToday(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
function lensCareAddDays(date,days){const [year,month,day]=date.split('-').map(Number);const result=new Date(year,month-1,day+days);return `${result.getFullYear()}-${String(result.getMonth()+1).padStart(2,'0')}-${String(result.getDate()).padStart(2,'0')}`}
function lensCareDaysLeft(date){const toUTC=value=>{const [year,month,day]=value.split('-').map(Number);return Date.UTC(year,month-1,day)};return Math.round((toUTC(date)-toUTC(lensCareToday()))/86400000)}
function lensCareDateLabel(date){const [year,month,day]=date.split('-').map(Number);return `${year}.${String(month).padStart(2,'0')}.${String(day).padStart(2,'0')} (${['일','월','화','수','목','금','토'][new Date(year,month-1,day).getDay()]})`}
function lensCareMessage(days){return days>0?`렌즈 교체일이 ${days}일 남았어요.`:days===0?'오늘은 렌즈 교체 예정일이에요.':`렌즈 교체 예정일이 ${Math.abs(days)}일 지났어요.`}
function lensCareNotice(days){return days===3?'교체일 3일 전에 알림을 보내드려요.':days>3?`교체일 3일 전부터 알림을 보내드려요. · D-${days}`:lensCareMessage(days)}
function lensCareState(){let saved=null;try{saved=JSON.parse(localStorage.getItem(LENS_CARE_KEY)||'null')}catch{}const validDate=typeof saved?.dueDate==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(saved.dueDate)&&!Number.isNaN(new Date(`${saved.dueDate}T00:00:00`).getTime());const state={dueDate:validDate?saved.dueDate:lensCareAddDays(lensCareToday(),lensCareDefaultDays()),enabled:saved?.enabled!==false,notifiedDueDate:typeof saved?.notifiedDueDate==='string'?saved.notifiedDueDate:''};if(!validDate)lensCareSave(state);return state}
function lensCareSave(state){try{localStorage.setItem(LENS_CARE_KEY,JSON.stringify(state))}catch{}}
function lensCareCard(){const product=lensCareProduct(),state=lensCareState();return `<article class="my-care-card lens-care-card"><div class="lens-care-product"><span class="lens-care-product-image"><img src="${lensCareImage()}" alt="${esc(product.name)} 렌즈"></span><div><span class="lens-care-badge">사용 중</span><h3>${esc(product.name)}</h3><p>그래픽 직경 ${esc(product.diameter)}mm <span aria-hidden="true">|</span> ${esc(product.pack)} · ${esc(product.cycle)}</p></div></div><div class="lens-care-fact">${lensCareCalendar}<div><span>교체 예정일</span><time id="lens-care-card-date" datetime="${state.dueDate}">${lensCareDateLabel(state.dueDate)}</time></div></div><div class="lens-care-fact lens-care-cycle">${lensCareInfo}<div><span>교체 주기</span><strong>${esc(product.cycle)}</strong></div></div><button class="my-outline-btn lens-care-open" type="button" data-care-action="open">${lensCareBell}알림 설정</button><p class="lens-care-notice">${lensCareInfo}<span id="lens-care-card-notice">${lensCareNotice(lensCareDaysLeft(state.dueDate))}</span></p></article>`}
function lensCareSync(state){const days=lensCareDaysLeft(state.dueDate);for(const id of ['lens-care-card-date','lens-care-dialog-date']){const element=document.getElementById(id);if(element){element.textContent=lensCareDateLabel(state.dueDate);element.setAttribute('datetime',state.dueDate)}}const notice=$('#lens-care-card-notice');if(notice)notice.textContent=lensCareNotice(days);const message=$('#lens-care-dialog-message');if(message)message.textContent=lensCareMessage(days);const dateInput=$('#lens-care-date-input');if(dateInput)dateInput.value=state.dueDate;const status=$('#lens-care-toggle-status');if(status)status.textContent=`3일 전 알림 ${state.enabled?'ON':'OFF'}`;const toggle=$('#lens-care-toggle');if(toggle)toggle.checked=state.enabled}
function openLensCare(){const product=lensCareProduct(),state=lensCareState();modal(`<div class="lens-care-dialog-body"><h2 id="lens-care-dialog-title">교체일 알림</h2><p class="lens-care-dialog-message" id="lens-care-dialog-message">${lensCareMessage(lensCareDaysLeft(state.dueDate))}</p><p class="lens-care-dialog-subtitle">건강한 착용을 위해 교체 시기를 놓치지 마세요.</p><div class="lens-care-dialog-product"><img src="${lensCareImage()}" alt="AMBER GLOW 브라운 렌즈"><div><strong>AMBER GLOW</strong><p>그래픽 직경 ${esc(product.diameter)}mm <span aria-hidden="true">|</span> ${LENS_CARE_CYCLE}</p></div></div><div class="lens-care-dialog-settings"><label class="lens-care-dialog-date">${lensCareCalendar}<span><span>교체 예정일</span><time id="lens-care-dialog-date" datetime="${state.dueDate}">${lensCareDateLabel(state.dueDate)}</time></span><input id="lens-care-date-input" type="date" value="${state.dueDate}" aria-label="렌즈 교체 예정일 변경"></label><label class="lens-care-dialog-toggle">${lensCareBell}<span><span>알림 설정</span><span id="lens-care-toggle-status">3일 전 알림 ${state.enabled?'ON':'OFF'}</span></span><input id="lens-care-toggle" type="checkbox" role="switch" ${state.enabled?'checked':''} aria-label="교체일 알림 설정"><span class="lens-care-switch" aria-hidden="true"></span></label></div><div class="lens-care-dialog-actions"><button type="button" class="my-outline-btn" data-care-action="later">나중에</button><a class="my-primary-btn" href="#/product/amber" data-care-action="product">교체 렌즈 보러가기</a></div></div>`,'care');$('#lens-care-date-input').addEventListener('change',event=>{const value=event.target.value;if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return;state.dueDate=value;state.notifiedDueDate='';lensCareSave(state);lensCareSync(state)});$('#lens-care-toggle').addEventListener('change',event=>{state.enabled=event.target.checked;lensCareSave(state);lensCareSync(state)});$('[data-care-action="later"]').onclick=()=>$('#dialog').close();$('[data-care-action="product"]').onclick=()=>$('#dialog').close()}
let lensCareAutoChecked=false;
function maybeShowLensCare(){if(lensCareAutoChecked)return;lensCareAutoChecked=true;const state=lensCareState(),days=lensCareDaysLeft(state.dueDate);if(!state.enabled||days>3||days<0||state.notifiedDueDate===state.dueDate)return;state.notifiedDueDate=state.dueDate;lensCareSave(state);openLensCare()}
function reservationStore(record){const raw=record?.store??record?.storeId??record?.store_id;const id=raw&&typeof raw==='object'?raw.id:raw;return config.stores.find(store=>store.id===id)||config.stores.find(store=>store.name===raw||store.name===record?.storeName)}
function reservationThumbnail(record){const store=reservationStore(record);return store?.image?`<img src="${esc(store.image)}" alt="${esc(store.name)} 매장">`:`<span class="store-photo-reference store-photo-${esc(store?.referencePhoto||'seongsu')}" aria-hidden="true"></span>`}
function openReservationCancel(number){const record=getBookings().find(item=>item.number===number);if(!record||record.status==='cancelled')return;const store=reservationStore(record),product=products.find(item=>item.id===record.product);modal(`<div class="reservation-cancel-dialog-body"><h2 id="reservation-cancel-title">예약을 취소할까요?</h2><p class="reservation-cancel-copy">예약을 취소하시면 기존 방문 일정이 취소되며, 필요 시 다시 예약하실 수 있습니다.</p><div class="reservation-cancel-detail"><div class="reservation-cancel-thumb">${reservationThumbnail(record)}</div><div><strong>${esc(store?.name||record.store)}</strong><dl><dt>방문 일시</dt><dd>${esc(record.date)} ${esc(record.time)}</dd><dt>예약 제품</dt><dd>${esc(product?.name||record.product)}</dd><dt>도수 · 수량</dt><dd>${esc(record.power)} · ${record.quantity}개</dd></dl></div></div><div class="reservation-cancel-actions"><button type="button" class="my-outline-btn" data-reservation-action="keep">예약 유지하기</button><button type="button" class="my-primary-btn" data-reservation-action="cancel">예약 취소하기</button></div></div>`,'reservation-cancel');
  $('[data-reservation-action="keep"]').onclick=()=>$('#dialog').close();
  $('[data-reservation-action="cancel"]').onclick=()=>{const updated=getBookings().map(item=>item.number===number?{...item,status:'cancelled'}:item);try{localStorage.setItem('lencia-bookings-v1',JSON.stringify(updated))}catch{}$('#dialog').close();render();showToast('예약이 취소되었습니다.')};
}
let toastTimer;
function showToast(message){document.querySelector('.lencia-toast')?.remove();const toast=document.createElement('div');toast.className='lencia-toast';toast.setAttribute('role','status');toast.textContent=message;document.body.appendChild(toast);const raf=window.requestAnimationFrame?window.requestAnimationFrame.bind(window):setTimeout;raf(()=>toast.classList.add('is-visible'));clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.classList.remove('is-visible');setTimeout(()=>toast.remove(),220)},2600)}
function mypage(view='home'){
  const likes=products.filter(p=>saved().includes(p.id));
  let profile=null;try{profile=JSON.parse(localStorage.getItem('lencia-profile')||'null')}catch{}
  const profileName=profile?.name||'LENCIA님',profileEmail=profile?.email||'lencia@lencia.co.kr';
  const bookings=getBookings().slice().sort((a,b)=>`${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  const upcoming=bookings.filter(record=>record.date>=lensCareToday());
  const nav=[['home','마이페이지','내 계정과 렌즈 상태를 한눈에 확인하세요.'],['reservations','예약 내역','매장 방문 예약을 확인하세요.'],['orders','구매 내역','구매한 렌즈 정보를 확인하세요.'],['likes','찜한 제품','관심 있는 렌즈를 모아보세요.'],['settings','계정 설정','개인정보와 알림을 관리하세요.']];
  const sidebarIcon=id=>`<span class="my-side-icon my-side-icon-${id}" aria-hidden="true"></span>`;
  const side=nav.map(([id,label])=>`<a class="my-side-link ${view===id?'is-active':''}" href="#/mypage/${id}" aria-current="${view===id?'page':'false'}">${sidebarIcon(id)}<span>${label}</span></a>`).join('');
  const empty=(title,copy,href,label)=>`<div class="my-empty"><h3>${title}</h3><p>${copy}</p>${href?`<a class="my-outline-btn" href="${href}">${label}</a>`:''}</div>`;
  const reservationItem=record=>{const store=reservationStore(record),product=products.find(p=>p.id===record.product),status=record.status==='completed'||record.status==='cancelled'?record.status:'upcoming',statusLabel={upcoming:'방문 예정',completed:'방문 완료',cancelled:'예약 취소'}[status];return `<article class="my-record"><div class="my-record-thumb">${reservationThumbnail(record)}</div><div class="my-record-copy"><p class="my-record-kicker">예약번호 ${esc(record.number)}</p><h3>${esc(store?.name||record.store)}</h3><p class="my-record-meta">${esc(record.date)} ${esc(record.time)} · ${esc(product?.name||record.product)} · 도수 ${esc(record.power)} · ${record.quantity}개</p></div><div class="my-record-actions"><span class="my-status my-status-${status}">${statusLabel}</span>${status==='upcoming'?`<button type="button" class="my-outline-btn my-record-cancel" data-reservation-cancel="${esc(record.number)}">예약 취소</button>`:''}</div></article>`};
  const reservationCard=upcoming.length?upcoming.slice(0,2).map(reservationItem).join(''):empty('다가오는 예약이 없습니다.','상품 상세에서 렌즈와 도수를 선택하고 매장 예약을 진행해보세요.','#/stores','매장 둘러보기');
  const reservationHistory=bookings.length?bookings.map(reservationItem).join(''):reservationCard;
  let body;
  if(view==='reservations') body=`<section class="my-section"><div class="my-section-head"><div><p class="my-eyebrow">RESERVATIONS</p><h2>예약 내역</h2></div><a href="#/stores">매장 찾기</a></div>${reservationHistory}</section>`;
  else if(view==='orders') body=`<section class="my-section"><div class="my-section-head"><div><p class="my-eyebrow">ORDERS</p><h2>구매 내역</h2></div></div>${empty('구매 내역이 없습니다.','오프라인 매장에서 구매한 렌즈가 이곳에 표시됩니다.','#/shop','SHOP 둘러보기')}</section>`;
  else if(view==='likes') body=`<section class="my-section"><div class="my-section-head"><div><p class="my-eyebrow">SAVED LENSES</p><h2>찜한 제품</h2></div><span class="my-count">${likes.length}개</span></div>${likes.length?`<div class="my-like-grid">${likes.map(p=>`<a class="my-like-card" href="#/product/${p.id}">${photo(p)}<span>${esc(p.name)}</span><small>${p.price}원 · ${p.diameter}mm</small></a>`).join('')}</div>`:empty('아직 찜한 제품이 없습니다.','마음에 드는 렌즈의 하트 아이콘을 눌러 저장해보세요.','#/shop','SHOP 둘러보기')}</section>`;
  else if(view==='settings') body=`<section class="my-section"><div class="my-section-head"><div><p class="my-eyebrow">ACCOUNT</p><h2>계정 설정</h2></div></div><form class="my-settings" id="my-settings"><label>이름<input name="name" value="${esc(profileName)}"></label><label>이메일<input name="email" type="email" value="${esc(profileEmail)}"></label><label class="my-check"><input type="checkbox" checked> 교체 주기 알림 받기</label><button class="my-primary-btn">설정 저장</button></form></section>`;
  else body=`<section class="my-profile"><div class="my-avatar" aria-hidden="true">L</div><div><p class="my-eyebrow">WELCOME BACK</p><h2>${esc(profileName)}</h2><p>${esc(profileEmail)}</p></div><a class="my-outline-btn" href="#/mypage/settings">프로필 수정</a></section><div class="my-quick-grid">${nav.slice(1).map(([id,label,copy])=>`<a class="my-quick-card" href="#/mypage/${id}">${sidebarIcon(id)}<span class="my-quick-title">${label}</span><small>${copy}</small></a>`).join('')}</div><section class="my-section"><div class="my-section-head"><div><p class="my-eyebrow">ORDERS</p><h2>최근 구매 내역</h2></div><a href="#/mypage/orders">전체 보기</a></div>${empty('최근 구매 내역이 없습니다.','구매한 렌즈와 구매 정보가 이곳에 표시됩니다.','#/shop','SHOP 둘러보기')}</section><section class="my-section"><div class="my-section-head"><div><p class="my-eyebrow">VISITS</p><h2>다가오는 예약</h2></div><a href="#/mypage/reservations">전체 보기</a></div>${reservationCard}</section><section class="my-section"><div class="my-section-head"><div><p class="my-eyebrow">LENS CARE</p><h2>렌즈 관리</h2></div></div>${lensCareCard()}</section>`;
  return `<main id="main" class="mypage-page"><div class="mypage-wrap">${PageTitle({label:'MY PAGE',title:'MY PAGE',subtitle:'LENCIA와 함께하는 나만의 뷰티 라이프'})}<div class="mypage-layout"><aside class="my-sidebar" aria-label="마이페이지 메뉴">${side}</aside><div class="my-content">${body}</div></div></div></main>`;
}
const storeViews=createStores({config,esc,products,modal,PageTitle});
const bookingViews=createBooking({config,products,PageTitle,esc,asset,productImage:productLensAsset});
let cleanupHomeMotion=()=>{};
function initHomeMotion(){
  const section=$('.home-page .collection');
  if(!section||!('IntersectionObserver' in window)||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  const targets=[...section.querySelectorAll('.collection-label,.collection h1,.collection-sub,.collection-item,.collection-button')];
  let observer;
  const reveal=element=>{
    if(element.classList.contains('collection-item'))element.querySelectorAll('[data-home-reveal]').forEach(child=>child.classList.add('is-visible'));
    else element.classList.add('is-visible');
    observer?.unobserve(element);
  };
  const checkVisible=()=>targets.forEach(element=>{
    if(element.classList.contains('is-visible')||element.classList.contains('collection-item')&&element.querySelector('[data-home-reveal]')?.classList.contains('is-visible'))return;
    const box=element.getBoundingClientRect();
    if(box.top<window.innerHeight*.92&&box.bottom>0)reveal(element);
  });
  try{
    observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)reveal(entry.target)}),{rootMargin:'0px 0px -8% 0px',threshold:0});
    targets.forEach(element=>observer.observe(element));
    section.classList.add('home-motion-ready');
    window.addEventListener('scroll',checkVisible,{passive:true});
    window.addEventListener('resize',checkVisible);
    requestAnimationFrame(checkVisible);
    cleanupHomeMotion=()=>{observer.disconnect();window.removeEventListener('scroll',checkVisible);window.removeEventListener('resize',checkVisible)};
  }catch{observer?.disconnect();section.classList.remove('home-motion-ready')}
}
function render(){cleanupHomeMotion();storeViews.cleanup();if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}if(tryOnFrame){cancelAnimationFrame(tryOnFrame);tryOnFrame=0;}if(tryOnResizeObserver){tryOnResizeObserver.disconnect();tryOnResizeObserver=null;}if(tryOnFaceLandmarker?.close){tryOnFaceLandmarker.close();tryOnFaceLandmarker=null;}tryOnModelLandmarks=null;tryOnModelImage=null;tryOnLensImage=null;const [route,id,storeId]=location.hash.replace(/^#\/?/,'').split('/');if(route==='shop'&&id==='month')filter='한달용';const isHome=!route;const brandFooterRoutes=new Set(['shop','stores','try-on','about']);$('#app').classList.toggle('home-page',isHome);$('#app').innerHTML=header()+(route==='shop'?shop():route==='product'?detail(id):route==='try-on'?tryOn(id):route==='stores'?storeViews.render(id,storeId):route==='booking'?bookingViews.render(id,storeId):route==='mypage'?mypage(id):route==='about'?about():route==='collection'?collection(id):home())+(isHome||brandFooterRoutes.has(route)?(isHome?'':footer(true)):(route==='mypage'||route==='try-on'||route==='booking'?'':footer()));document.title='LENCIA';window.scrollTo(0,0);bind();initHomeMotion();maybeShowLensCare();}
function modal(html,search=false){const dialog=$('#dialog');dialog.classList.toggle('search-dialog',Boolean(search));dialog.classList.toggle('care-dialog',search==='care');dialog.classList.toggle('ar-dialog',search==='ar');dialog.classList.toggle('reservation-cancel-dialog',search==='reservation-cancel');if(search)dialog.setAttribute('aria-labelledby',search==='care'?'lens-care-dialog-title':search==='ar'?'ar-dialog-title':search==='reservation-cancel'?'reservation-cancel-title':'search-dialog-title');else dialog.removeAttribute('aria-labelledby');$('#dialog-content').innerHTML=html;dialog.showModal();if(search==='care'||search==='ar'||search==='reservation-cancel'){dialog.tabIndex=-1;dialog.focus({preventScroll:true})}}
function openLensSearch(){
  const suggestions=['GLACIER','브라운','라벤더','모카','올리브'];
  modal(`<div class="search-dialog-heading"><h2 id="search-dialog-title">렌즈 검색</h2><p>원하는 렌즈를 빠르게 찾아보세요.</p></div><form id="search-form" role="search"><label class="search-visually-hidden" for="query">렌즈 검색어</label><div class="search-input-field">${icon('imgIconSearch')}<input id="query" name="query" type="search" placeholder="GLACIER, 브라운..." autocomplete="off"></div><div class="search-suggestions"><p>추천 검색어</p><div>${suggestions.map(term=>`<button type="button" data-search-term="${term}">${term}</button>`).join('')}</div></div><button class="btn primary search-submit" type="submit">검색</button></form>`,true);
  const form=$('#search-form'),input=$('#query');
  form.onsubmit=event=>{event.preventDefault();query=input.value.trim();filter='전체';$('#dialog').close();if(location.hash==='#/shop')render();else location.hash='/shop'};
  form.querySelectorAll('[data-search-term]').forEach(button=>button.onclick=()=>{input.value=button.dataset.searchTerm;form.requestSubmit()});
  input.focus();
}
let cleanupBrandVideo = () => {};
function bind(){
storeViews.bind();
bookingViews.bind();
cleanupBrandVideo();
const brandVideo = $('.film video');
if (brandVideo) {
  const listeners = new AbortController();
  cleanupBrandVideo = () => listeners.abort();
  brandVideo.defaultMuted = true;
  brandVideo.muted = true;
  brandVideo.volume = 0;
  brandVideo.autoplay = true;
  brandVideo.loop = true;
  brandVideo.playsInline = true;
  brandVideo.controls = false;
  let attempt = 0;
  const resume = async () => {
    if (!brandVideo.isConnected || document.hidden) return;
    const currentAttempt = ++attempt;
    try {
      await brandVideo.play();
    } catch (error) {
      if (error.name !== 'NotAllowedError' || currentAttempt !== attempt || !brandVideo.isConnected) return;
      // Keep autoplay working if the browser requires a gesture for audio.
      brandVideo.muted = true;
      brandVideo.play()?.catch(() => {});
    }
  };
  const options = {signal: listeners.signal};
  document.addEventListener('visibilitychange', resume, options);
  brandVideo.addEventListener('loadeddata', resume, {once: true});
  brandVideo.addEventListener('canplay', resume, {once: true});
  brandVideo.load();
  resume();
}
function stopTryOnCamera(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}if(tryOnFrame){cancelAnimationFrame(tryOnFrame);tryOnFrame=0}if(tryOnFaceLandmarker?.close){tryOnFaceLandmarker.close();tryOnFaceLandmarker=null}}
function preloadTryOnWornImages(){for(const {id,category,tryOnWornImage} of products){const wornAsset=tryOnWornImage||(category==='원데이'?`tryon-worn-${id}`:null);if(tryOnWornImages.has(id)||!wornAsset)continue;const image=new Image();tryOnWornImages.set(id,image);image.onload=()=>{if(tryOnDefaultModel&&tryOnLensId===id)tryOnRenderComposite()};image.src=asset(wornAsset)}}
function setTryOnLens(id){const p=products.find(item=>item.id===id)||products[0];const src=productLensAsset(p);tryOnLensId=p.id;document.querySelectorAll('.tryon-lens-card').forEach(card=>{const selected=card.dataset.preview===p.id;card.classList.toggle('is-selected',selected);card.setAttribute('aria-pressed',selected)});['#tryon-lens-a','#tryon-lens-b'].forEach(selector=>{const image=$(selector);if(image)image.src=src});const label=$('#preview-label');if(label)label.textContent=p.name;const shell=$('.tryon-workspace');if(shell)shell.dataset.selected=p.id;['#tryon-detail-link','#tryon-reserve-link'].forEach(selector=>{const link=$(selector);if(link)link.href=`#/product/${p.id}`});if(tryOnDefaultModel){const worn=tryOnWornImages.get(p.id);if(worn?.complete&&worn.naturalWidth)tryOnRenderComposite();return}tryOnLensImage=new Image();tryOnLensImage.onload=tryOnRenderComposite;tryOnLensImage.src=src;tryOnRenderComposite()}
const TRYON_IRIS_GROUPS=[[468,469,470,471,472],[473,474,475,476,477]];
const TRYON_EYE_CONTOURS=[[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],[362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398]];
const TRYON_LENS_TUNING={
  glacier:{scale:1.12,opacity:.72,saturation:.84,brightness:1.04,patternStrength:.34,neutralization:.74,lift:.095,color:'#8fa9bd'},
  haze:{scale:1.12,opacity:.7,saturation:.88,brightness:1.02,patternStrength:.33,neutralization:.7,lift:.085,color:'#a89bbd'},
  amber:{scale:1.13,opacity:.64,saturation:.72,brightness:.98,patternStrength:.39,neutralization:.58,lift:.065,color:'#a5764f'},
  coco:{scale:1.12,opacity:.57,saturation:.61,brightness:.96,patternStrength:.36,neutralization:.43,lift:.04,color:'#7c6357'},
  dusk:{scale:1.1,opacity:.45,saturation:.6,brightness:.82,patternStrength:.5,color:'#46505a'},
  moss:{scale:1.13,opacity:.67,saturation:.76,brightness:.99,patternStrength:.38,neutralization:.64,lift:.075,color:'#82936c'}
};
const TRYON_DEFAULT_IRIS_CALIBRATION=[{useContourCenter:true,radiusX:.0255,radiusY:.023},{useContourCenter:true,radiusX:.0255,radiusY:.023}];
const tryOnDebugEnabled=()=>new URLSearchParams(location.search).has('tryonDebug')||location.hash.includes('tryonDebug');
const tryOnSmooth=(edge0,edge1,value)=>{const t=Math.max(0,Math.min(1,(value-edge0)/(edge1-edge0)));return t*t*(3-2*t)};
function tryOnHexColor(value){const hex=value.replace('#','');return [0,2,4].map(index=>parseInt(hex.slice(index,index+2),16)/255)}
function tryOnBuildLensTexture(image,id){if(!image?.naturalWidth)return null;const cached=tryOnTextureCache.get(id);if(cached)return cached;const size=512,source=document.createElement('canvas');source.width=source.height=size;const sourceContext=source.getContext('2d',{willReadFrequently:true});sourceContext.drawImage(image,0,0,size,size);const sourcePixels=sourceContext.getImageData(0,0,size,size).data;const output=new Uint8ClampedArray(size*size*4),radialSums=new Float64Array(64),radialCounts=new Uint32Array(64);const half=size/2;for(let y=0;y<size;y++){for(let x=0;x<size;x++){const dx=(x-half)/half,dy=(y-half)/half,r=Math.hypot(dx,dy);if(r>=1)continue;const angle=Math.atan2(dy,dx);const sampleRadius=.32+Math.min(r,1)*.38;const sx=Math.max(0,Math.min(size-1,Math.round(half+Math.cos(angle)*sampleRadius*half)));const sy=Math.max(0,Math.min(size-1,Math.round(half+Math.sin(angle)*sampleRadius*half)));const from=(sy*size+sx)*4,to=(y*size+x)*4;for(let channel=0;channel<3;channel++)output[to+channel]=sourcePixels[from+channel];output[to+3]=Math.round(255*tryOnSmooth(.24,.34,r)*(1-tryOnSmooth(.93,1,r)));const bucket=Math.min(63,Math.floor(r*64));radialSums[bucket]+=(output[to]*.2126+output[to+1]*.7152+output[to+2]*.0722)/255;radialCounts[bucket]++}}const radialMean=Float32Array.from(radialSums,(sum,index)=>radialCounts[index]?sum/radialCounts[index]:.5);const texture={width:size,height:size,data:output,radialMean};tryOnTextureCache.set(id,texture);return texture}
function tryOnCropTransform(imageWidth,imageHeight,stageWidth,stageHeight){const scale=Math.max(stageWidth/imageWidth,stageHeight/imageHeight);const renderedWidth=imageWidth*scale,renderedHeight=imageHeight*scale;return {scale,offsetX:(stageWidth-renderedWidth)/2,offsetY:(stageHeight-renderedHeight)/2}}
function tryOnMapPoint(point,transform,imageWidth,imageHeight){return {x:point.x*imageWidth*transform.scale+transform.offsetX,y:point.y*imageHeight*transform.scale+transform.offsetY}}
function tryOnFacePose(landmarks){const p=index=>landmarks[index];const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);const leftEye=p(33),rightEye=p(263),nose=p(1),forehead=p(10),chin=p(152),leftCheek=p(234),rightCheek=p(454);if(!leftEye||!rightEye||!nose||!forehead||!chin)return {yaw:0,pitch:0,roll:0};const eyeCenterX=(leftEye.x+rightEye.x)/2,eyeLineY=(leftEye.y+rightEye.y)/2,faceWidth=distance(leftCheek||leftEye,rightCheek||rightEye)||.5,faceHeight=distance(forehead,chin)||.8;const yaw=Math.max(-.85,Math.min(.85,(nose.x-eyeCenterX)/faceWidth*2.1));const pitch=Math.max(-.7,Math.min(.7,((nose.y-eyeLineY)/faceHeight-.18)*3.1));const roll=Math.atan2(rightEye.y-leftEye.y,rightEye.x-leftEye.x);return {yaw,pitch,roll}}
function tryOnIrisStats(landmarks,irisIds,contourIds,transform,imageWidth,imageHeight,pose,calibration){const iris=irisIds.map(index=>landmarks[index]).filter(Boolean);const lids=contourIds.map(index=>landmarks[index]).filter(Boolean);if(iris.length<5||lids.length!==contourIds.length)return null;const mapped=iris.map(point=>tryOnMapPoint(point,transform,imageWidth,imageHeight));const contour=lids.map(point=>tryOnMapPoint(point,transform,imageWidth,imageHeight));const contourCenter={x:(Math.min(...contour.map(p=>p.x))+Math.max(...contour.map(p=>p.x)))/2,y:(Math.min(...contour.map(p=>p.y))+Math.max(...contour.map(p=>p.y)))/2};const detectedCenter=tryOnMapPoint(iris[0],transform,imageWidth,imageHeight);const center=calibration?.useContourCenter?contourCenter:detectedCenter;const measuredX=Math.hypot(mapped[1].x-mapped[3].x,mapped[1].y-mapped[3].y)/2;const measuredY=Math.hypot(mapped[2].x-mapped[4].x,mapped[2].y-mapped[4].y)/2;const radiusX=calibration?calibration.radiusX*imageWidth*transform.scale:measuredX;const radiusY=calibration?calibration.radiusY*imageHeight*transform.scale:measuredY;if(!Number.isFinite(radiusX)||radiusX<3||radiusX>imageWidth*transform.scale*.12)return null;const eyeWidth=Math.hypot(contour[0].x-contour[8].x,contour[0].y-contour[8].y);if(radiusX>eyeWidth*.48)return null;const gazeProjection=calibration?1:Math.max(.72,Math.min(1.03,radiusY/radiusX));const angle=calibration?.angle??Math.atan2(contour[8].y-contour[0].y,contour[8].x-contour[0].x);return {center,radiusX,radiusY,renderRadiusX:radiusX,renderRadiusY:radiusX*gazeProjection,angle,contour,pose}}
function tryOnRenderDebug(metrics,width,height,pixelRatio){const debug=$('#tryon-debug-canvas');if(!debug)return;debug.hidden=!tryOnDebugEnabled();if(debug.hidden)return;debug.width=Math.round(width*pixelRatio);debug.height=Math.round(height*pixelRatio);debug.style.width=width+'px';debug.style.height=height+'px';const ctx=debug.getContext('2d');ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);ctx.clearRect(0,0,width,height);metrics.forEach((stat,index)=>{ctx.save();ctx.strokeStyle='#22a6f2';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(stat.center.x,stat.center.y,stat.radiusX,stat.radiusY,stat.angle,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#ffd166';ctx.beginPath();stat.contour.forEach((point,i)=>i?ctx.lineTo(point.x,point.y):ctx.moveTo(point.x,point.y));ctx.closePath();ctx.stroke();ctx.strokeStyle='#ff4f8b';ctx.setLineDash([4,3]);ctx.beginPath();ctx.ellipse(stat.center.x,stat.center.y,stat.renderRadiusX,stat.renderRadiusY,stat.angle,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#22a6f2';ctx.beginPath();ctx.arc(stat.center.x,stat.center.y,3,0,Math.PI*2);ctx.fill();ctx.restore();ctx.fillStyle='#172d50';ctx.font='11px Pretendard, sans-serif';ctx.fillText((index?'R':'L')+' iris '+Math.round(stat.radiusX*2)+'px · lens '+Math.round(stat.renderRadiusX*2)+'px · ×'+(stat.scaleFactor||1).toFixed(2),12,18+index*16)})}
function tryOnBlendEye(ctx,stat,texture,tuning,pixelRatio){
  const radiusX=stat.renderRadiusX,radiusY=stat.renderRadiusY;
  const left=Math.max(0,Math.floor((stat.center.x-radiusX-2)*pixelRatio)),top=Math.max(0,Math.floor((stat.center.y-radiusY-2)*pixelRatio));
  const right=Math.min(ctx.canvas.width,Math.ceil((stat.center.x+radiusX+2)*pixelRatio)),bottom=Math.min(ctx.canvas.height,Math.ceil((stat.center.y+radiusY+2)*pixelRatio));
  if(right<=left||bottom<=top)return;
  const mask=document.createElement('canvas');mask.width=right-left;mask.height=bottom-top;
  const maskContext=mask.getContext('2d',{willReadFrequently:true});maskContext.setTransform(pixelRatio,0,0,pixelRatio,-left,-top);
  maskContext.fillStyle='#fff';maskContext.beginPath();stat.contour.forEach((point,index)=>index?maskContext.lineTo(point.x,point.y):maskContext.moveTo(point.x,point.y));maskContext.closePath();maskContext.fill();
  const eyeMask=maskContext.getImageData(0,0,mask.width,mask.height).data;
  const patch=ctx.getImageData(left,top,mask.width,mask.height),pixels=patch.data;
  const [red,green,blue]=tryOnHexColor(tuning.color),target=[red,green,blue];
  const targetLuma=red*.2126+green*.7152+blue*.0722;
  const cosine=Math.cos(stat.angle),sine=Math.sin(stat.angle),size=texture.width;
  for(let y=0;y<mask.height;y++)for(let x=0;x<mask.width;x++){
    const i=(y*mask.width+x)*4;if(!eyeMask[i+3])continue;
    const px=(left+x+.5)/pixelRatio-stat.center.x,py=(top+y+.5)/pixelRatio-stat.center.y;
    const dx=(px*cosine+py*sine)/radiusX,dy=(-px*sine+py*cosine)/radiusY,r=Math.hypot(dx,dy);
    if(r>=1)continue;
    const tx=Math.max(0,Math.min(size-1,Math.floor((dx+1)*size/2))),ty=Math.max(0,Math.min(size-1,Math.floor((dy+1)*size/2)));
    const t=(ty*size+tx)*4,coverage=texture.data[t+3]/255;if(!coverage)continue;
    const original=[pixels[i]/255,pixels[i+1]/255,pixels[i+2]/255];
    const originalLuma=original[0]*.2126+original[1]*.7152+original[2]*.0722;
    const source=[texture.data[t]/255,texture.data[t+1]/255,texture.data[t+2]/255];
    const sourceLuma=source[0]*.2126+source[1]*.7152+source[2]*.0722;
    const highlight=1-tryOnSmooth(.42,.8,originalLuma)*.88;
    const alpha=coverage*(eyeMask[i+3]/255)*tuning.opacity*highlight;
    if(tryOnLensId==='dusk'){
      const shade=Math.max(.58,Math.min(1.12,.74+originalLuma*.65))*tuning.brightness;
      for(let channel=0;channel<3;channel++){
        const pattern=(source[channel]-sourceLuma)*tuning.saturation+(Math.min(sourceLuma,.72)-.53)*.65;
        const color=Math.max(0,Math.min(1,target[channel]*shade+pattern*tuning.patternStrength));
        pixels[i+channel]=Math.round((original[channel]*(1-alpha)+color*alpha)*255);
      }
      continue;
    }
    const radial=tryOnSmooth(.3,.52,r)*(1-tryOnSmooth(.82,1,r)*.22);
    const naturalAlpha=alpha*radial;
    const bucket=Math.min(63,Math.floor(r*64));
    const streak=Math.max(-.16,Math.min(.16,sourceLuma-texture.radialMean[bucket]));
    for(let channel=0;channel<3;channel++){
      const originalDetail=original[channel]-originalLuma;
      const productChroma=(target[channel]-targetLuma)*tuning.saturation*1.35;
      const productPattern=((source[channel]-sourceLuma)*.42+streak*.7)*tuning.patternStrength;
      const recolored=Math.max(0,Math.min(1,originalLuma+originalDetail*(1-tuning.neutralization)+productChroma+productPattern+tuning.lift*tuning.brightness));
      pixels[i+channel]=Math.round((original[channel]*(1-naturalAlpha)+recolored*naturalAlpha)*255);
    }
  }
  ctx.putImageData(patch,left,top);
}
function tryOnRenderComposite(){
  const canvas=$('#tryon-canvas'),stage=$('#tryon-stage'),image=tryOnModelImage||$('#tryon-model');
  if(!canvas||!stage||!image||!image.naturalWidth)return;
  const width=stage.clientWidth,height=stage.clientHeight;if(!width||!height)return;
  const pixelRatio=window.devicePixelRatio||1;canvas.width=Math.round(width*pixelRatio);canvas.height=Math.round(height*pixelRatio);
  canvas.style.width=width+'px';canvas.style.height=height+'px';
  const transform=tryOnCropTransform(image.naturalWidth,image.naturalHeight,width,height);
  if(tryOnDefaultModel)transform.offsetX-=width*.015;
  const drawBase=ctx=>{ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);ctx.clearRect(0,0,width,height);ctx.drawImage(image,0,0,image.naturalWidth,image.naturalHeight,transform.offsetX,transform.offsetY,image.naturalWidth*transform.scale,image.naturalHeight*transform.scale)};
  const ctx=canvas.getContext('2d',{willReadFrequently:true});drawBase(ctx);
  const beforeCanvas=$('#tryon-before-canvas');
  if(beforeCanvas){beforeCanvas.width=canvas.width;beforeCanvas.height=canvas.height;beforeCanvas.style.width=width+'px';beforeCanvas.style.height=height+'px';drawBase(beforeCanvas.getContext('2d'));beforeCanvas.hidden=false;image.hidden=true}
  if(tryOnDefaultModel){
    canvas.setAttribute('aria-label','선택한 렌즈 착용 이미지 미리보기');
    window.__lenciaTryOnIrisMetrics=null;
    const debug=$('#tryon-debug-canvas');if(debug)debug.hidden=true;
    const worn=tryOnWornImages.get(tryOnLensId);
    if(worn?.complete&&worn.naturalWidth){
      const alignment=TRYON_WORN_ALIGNMENT[tryOnLensId]||{scale:1,x:0,y:0};
      const photoScale=width*alignment.scale/worn.naturalWidth;
      ctx.drawImage(worn,transform.offsetX+width*alignment.x/256,transform.offsetY+width*alignment.y/256,worn.naturalWidth*photoScale,worn.naturalHeight*photoScale);
    }
    return;
  }
  canvas.setAttribute('aria-label','홍채 랜드마크 기반 렌즈 합성 미리보기');
  if(!tryOnModelLandmarks)return;
  const pose=tryOnFacePose(tryOnModelLandmarks),tuning=TRYON_LENS_TUNING[tryOnLensId]||TRYON_LENS_TUNING.glacier;
  const metrics=TRYON_IRIS_GROUPS.map((group,index)=>tryOnIrisStats(tryOnModelLandmarks,group,TRYON_EYE_CONTOURS[index],transform,image.naturalWidth,image.naturalHeight,pose,tryOnDefaultModel?TRYON_DEFAULT_IRIS_CALIBRATION[index]:null)).filter(Boolean).map(stat=>({...stat,renderRadiusX:stat.renderRadiusX*tuning.scale,renderRadiusY:stat.renderRadiusY*tuning.scale,scaleFactor:tuning.scale,opacity:tuning.opacity}));
  window.__lenciaTryOnIrisMetrics={pose,eyes:metrics};tryOnRenderDebug(metrics,width,height,pixelRatio);
  if(!tryOnLensImage?.complete||!tryOnLensImage.naturalWidth)return;
  const texture=tryOnBuildLensTexture(tryOnLensImage,tryOnLensId);if(!texture)return;
  metrics.forEach(stat=>tryOnBlendEye(ctx,stat,texture,tuning,pixelRatio));
}
async function analyzeTryOnModel(){
  const image=$('#tryon-model');if(!image)return;tryOnModelImage=image;
  if(tryOnDefaultModel){tryOnRenderComposite();return}
  const source=image.src;
  if(tryOnFaceLandmarker?.close){tryOnFaceLandmarker.close();tryOnFaceLandmarker=null}
  try{
    if(!image.complete||!image.naturalWidth)await new Promise(resolve=>image.addEventListener('load',resolve,{once:true}));
    if(tryOnDefaultModel||image.src!==source)return;
    const note=$('.tryon-note');if(note)note.textContent='홍채 랜드마크를 분석하고 있습니다.';
    const vision=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.20/vision_bundle.mjs');
    const fileset=await vision.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.20/wasm');
    const options={baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',delegate:'GPU'},runningMode:'IMAGE',numFaces:1};
    let landmarker;try{landmarker=await vision.FaceLandmarker.createFromOptions(fileset,options)}catch{options.baseOptions.delegate='CPU';landmarker=await vision.FaceLandmarker.createFromOptions(fileset,options)}
    if(tryOnDefaultModel||image.src!==source){landmarker.close?.();return}
    tryOnFaceLandmarker=landmarker;
    const result=landmarker.detect(image),landmarks=result.faceLandmarks?.[0];if(!landmarks)throw new Error('face-not-found');
    tryOnModelLandmarks=landmarks;
    const lensId=$('.tryon-workspace')?.dataset.selected||products[0].id;setTryOnLens(lensId);
    if(note)note.textContent='홍채 랜드마크 기반으로 렌즈 위치를 정렬했습니다.';
    tryOnRenderComposite();
  }catch(error){
    if(tryOnDefaultModel||image.src!==source)return;
    tryOnModelLandmarks=null;image.hidden=false;
    const before=$('#tryon-before-canvas');if(before)before.hidden=true;
    const composite=$('#tryon-canvas');composite?.getContext('2d')?.clearRect(0,0,composite.width,composite.height);
    const debug=$('#tryon-debug-canvas');debug?.getContext('2d')?.clearRect(0,0,debug.width,debug.height);
    const note=$('.tryon-note');if(note)note.textContent='홍채를 확인하지 못했습니다. 정면 사진을 다시 선택해 주세요.';
    console.warn('TRY ON Face Landmarker unavailable',error);
  }
}
function updateTryOnEyes(landmarks){const overlay=document.querySelectorAll('.tryon-eye');const pairs=[[landmarks[33],landmarks[133]],[landmarks[362],landmarks[263]]];const mirrored=$('.tryon-after-layer')?.classList.contains('is-camera');pairs.forEach((pair,index)=>{if(!pair[0]||!pair[1]||!overlay[index])return;const rawX=(pair[0].x+pair[1].x)/2;const center={x:mirrored?1-rawX:rawX,y:(pair[0].y+pair[1].y)/2};const width=Math.hypot(pair[0].x-pair[1].x,pair[0].y-pair[1].y)*1.7;overlay[index].style.left=`${center.x*100}%`;overlay[index].style.top=`${center.y*100}%`;overlay[index].style.width=`${Math.max(5,Math.min(18,width*100))}%`})}
async function loadTryOnFaceLandmarker(video){try{const vision=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.20/vision_bundle.mjs');const fileset=await vision.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.20/wasm');tryOnFaceLandmarker=await vision.FaceLandmarker.createFromOptions(fileset,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',delegate:'GPU'},runningMode:'VIDEO',numFaces:1});const tick=(now)=>{if(!stream||!video.isConnected||video.readyState<2)return;try{const result=tryOnFaceLandmarker.detectForVideo(video,now);if(result.faceLandmarks?.[0])updateTryOnEyes(result.faceLandmarks[0])}catch{}tryOnFrame=requestAnimationFrame(tick)};tryOnFrame=requestAnimationFrame(tick)}catch{const note=$('.tryon-note');if(note)note.textContent='카메라 위치를 자동으로 추적할 수 없어 기본 위치에 렌즈를 표시합니다.'}}
async function startTryOnCamera(){const video=$('#tryon-camera'),afterVideo=$('#tryon-camera-after');if(!video||!navigator.mediaDevices?.getUserMedia){modal('<h2>카메라를 사용할 수 없습니다</h2><p>브라우저 카메라 권한을 확인하거나 모델 이미지 모드를 사용해 주세요.</p>');return}stopTryOnCamera();try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:720}},audio:false});[video,afterVideo].forEach(el=>{if(el){el.srcObject=stream;el.hidden=false;el.play?.().catch(()=>{})}});$('.tryon-base-layer')?.setAttribute('hidden','');$('.tryon-camera-layer')?.removeAttribute('hidden');$('#tryon-after-model')?.setAttribute('hidden','');$('.tryon-after-layer')?.classList.add('is-camera');$('.tryon-mode[data-tryon-mode="camera"]')?.classList.add('is-active');$('.tryon-mode[data-tryon-mode="model"]')?.classList.remove('is-active');$('.tryon-mode[data-tryon-mode="camera"]')?.setAttribute('aria-selected','true');$('.tryon-mode[data-tryon-mode="model"]')?.setAttribute('aria-selected','false');const label=$('#preview-label');if(label)label.textContent='라이브 카메라 · 렌즈 적용 중';loadTryOnFaceLandmarker(video)}catch{stopTryOnCamera();modal('<h2>카메라를 사용할 수 없습니다</h2><p>브라우저 카메라 권한을 확인하거나 모델 이미지 모드로 전환해 주세요.</p>')}}
function setTryOnModel(){stopTryOnCamera();const video=$('#tryon-camera'),afterVideo=$('#tryon-camera-after');[video,afterVideo].forEach(el=>{if(el){el.srcObject=null;el.hidden=true}});$('.tryon-base-layer')?.removeAttribute('hidden');$('.tryon-camera-layer')?.setAttribute('hidden','');$('#tryon-after-model')?.setAttribute('hidden','');$('.tryon-after-layer')?.classList.remove('is-camera');$('.tryon-mode[data-tryon-mode="model"]')?.classList.add('is-active');$('.tryon-mode[data-tryon-mode="camera"]')?.classList.remove('is-active');$('.tryon-mode[data-tryon-mode="model"]')?.setAttribute('aria-selected','true');$('.tryon-mode[data-tryon-mode="camera"]')?.setAttribute('aria-selected','false');const label=$('#preview-label');if(label)label.textContent=products.find(p=>p.id===$('.tryon-workspace')?.dataset.selected)?.name||products[0].name;tryOnDefaultModel=true;tryOnModelLandmarks=null;const model=$('#tryon-model');if(model){model.alt='LENCIA 모델 미리보기';tryOnModelImage=model;model.onload=tryOnRenderComposite;const defaultSource=asset('tryon-model-front');if(!model.src.endsWith(defaultSource))model.src=defaultSource}tryOnRenderComposite()}
function setTryOnCompare(value){const next=Math.max(0,Math.min(100,Number(value)||0));const after=$('#tryon-after-layer'),divider=$('#tryon-divider');after?.style.setProperty('--compare',next+'%');divider?.style.setProperty('left',next+'%');return next}
function bindTryOnCompare(){const stage=$('#tryon-stage');if(!stage)return;let dragging=false;const move=event=>{const rect=stage.getBoundingClientRect();if(rect.width)setTryOnCompare((event.clientX-rect.left)/rect.width*100)};const stop=event=>{dragging=false;if(event?.pointerId!=null)stage.releasePointerCapture?.(event.pointerId)};stage.addEventListener('pointerdown',event=>{if(event.target.closest('button')&&!event.target.closest('.tryon-divider button'))return;dragging=true;stage.setPointerCapture?.(event.pointerId);move(event)});stage.addEventListener('pointermove',event=>{if(dragging)move(event)});stage.addEventListener('pointerup',stop);stage.addEventListener('pointercancel',stop)}
function openTryOnArGuide(){modal(`<div class="ar-dialog-body"><p class="ar-dialog-label">AR 이용 안내</p><h2 id="ar-dialog-title">LENCIA (AR)는 앱에서만 이용할 수 있어요.</h2><p class="ar-dialog-subtitle">지금 LENCIA 앱을 다운로드하고 모든 기능을 활용해 보세요.</p><button class="btn primary search-submit ar-download-button" type="button" id="ar-download-button">LENCIA 앱 다운로드하기</button><p class="ar-download-status" id="ar-download-status" role="status" hidden></p></div>`,'ar');$('#ar-download-button').onclick=()=>{let url;try{url=new URL(config.appDownloadUrl||'',location.href)}catch{}if(config.appDownloadUrl&&url?.protocol==='https:'){window.open(url.href,'_blank','noopener,noreferrer');return}const status=$('#ar-download-status');status.textContent='앱 다운로드 링크를 준비 중입니다.';status.hidden=false}}
function bindTryOnArGuide(){const button=document.querySelector('[data-tryon-mode="camera"]');if(!button)return;button.textContent='사진 업로드';button.dataset.tryonMode='upload';button.setAttribute('aria-label','사진 업로드');const note=$('.tryon-note');if(note)note.textContent='사진 업로드 AR 기능은 LENCIA 앱에서 이용할 수 있습니다.'}
function saveTryOn(){const frame=$('#tryon-stage'),source=$('#tryon-model');if(!frame||!source)return;const canvas=document.createElement('canvas');canvas.width=source.naturalWidth||1080;canvas.height=source.naturalHeight||1440;const ctx=canvas.getContext('2d');if(stream){const video=$('#tryon-camera');canvas.width=video.videoWidth||1280;canvas.height=video.videoHeight||720;ctx.drawImage(video,0,0,canvas.width,canvas.height)}else if($('#tryon-canvas')?.width){const composite=$('#tryon-canvas');canvas.width=composite.width;canvas.height=composite.height;ctx.drawImage(composite,0,0)}else{ctx.drawImage(source,0,0,canvas.width,canvas.height)}const link=document.createElement('a');link.download='lencia-virtual-try-on.png';link.href=canvas.toDataURL('image/png');link.click()}
async function handleTryOnAction(type){if(type==='zoom-in'||type==='zoom-out'){tryOnScale=Math.max(1,Math.min(1.35,tryOnScale+(type==='zoom-in'?.1:-.1)));const stage=$('#tryon-stage');if(stage)stage.style.setProperty('--tryon-scale',tryOnScale);const label=$('#tryon-zoom');if(label)label.textContent=`${Math.round(tryOnScale*100)}%`;return}if(type==='fullscreen'){const frame=$('.tryon-stage-shell');if(frame?.requestFullscreen)await frame.requestFullscreen();return}if(type==='save'){saveTryOn();return}if(type==='share'){const url=location.href;if(navigator.share){try{await navigator.share({title:'LENCIA Virtual Try-On',text:'LENCIA 렌즈 가상 피팅 결과',url})}catch{}}else if(navigator.clipboard){await navigator.clipboard.writeText(url);modal('<h2>링크를 복사했어요</h2><p>가상 피팅 결과 링크를 공유할 수 있습니다.</p>')}return}}
function bindTryOn(){if(!$('.tryon-page'))return;preloadTryOnWornImages();document.querySelector('.tryon-compare-controls')?.remove();const debugStage=$('#tryon-stage');if(debugStage&&!$('#tryon-debug-canvas')){const debugCanvas=document.createElement('canvas');debugCanvas.id='tryon-debug-canvas';debugCanvas.className='tryon-debug-canvas';debugCanvas.hidden=!tryOnDebugEnabled();debugStage.appendChild(debugCanvas)}const baseLayer=$('.tryon-base-layer');if(baseLayer&&!$('#tryon-before-canvas')){const beforeCanvas=document.createElement('canvas');beforeCanvas.id='tryon-before-canvas';beforeCanvas.className='tryon-before-canvas';beforeCanvas.hidden=true;baseLayer.appendChild(beforeCanvas)}bindTryOnArGuide();document.querySelectorAll('[data-tryon-mode]').forEach(button=>button.onclick=()=>button.dataset.tryonMode==='model'?setTryOnModel():openTryOnArGuide());document.querySelectorAll('[data-preview]').forEach(button=>button.onclick=()=>setTryOnLens(button.dataset.preview));document.querySelectorAll('[data-tryon-action]').forEach(button=>button.onclick=()=>handleTryOnAction(button.dataset.tryonAction));$('#tryon-slider')?.addEventListener('input',event=>setTryOnCompare(event.target.value));$('#tryon-toggle')?.addEventListener('change',event=>{document.querySelector('.tryon-page')?.classList.toggle('is-comparison-off',!event.target.checked)});document.querySelectorAll('.tryon-filter-row button').forEach(button=>button.onclick=()=>{document.querySelectorAll('.tryon-filter-row button').forEach(item=>item.classList.remove('is-selected'));button.classList.add('is-selected')});const model=$('#tryon-model');if(model){tryOnDefaultModel=true;tryOnModelImage=model;model.src=asset('tryon-model-front');$('#tryon-after-model')?.setAttribute('src',asset('tryon-model-front'));model.addEventListener('load',analyzeTryOnModel,{once:true});if(model.complete&&model.naturalWidth)analyzeTryOnModel()}bindTryOnCompare();const stage=$('#tryon-stage');if(stage&&window.ResizeObserver){tryOnResizeObserver=new ResizeObserver(tryOnRenderComposite);tryOnResizeObserver.observe(stage)}}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;if(location.hash==='#/shop')render();else location.hash='/shop'});document.querySelectorAll('[data-like]').forEach(b=>b.onclick=()=>{let a=saved(),id=b.dataset.like;a=a.includes(id)?a.filter(x=>x!==id):[...a,id];localStorage.setItem('lencia-likes',JSON.stringify(a));b.setAttribute('aria-pressed',a.includes(id))});document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>modal(`<h2>${b.dataset.info}</h2><p>내용 준비 중입니다.</p>`));document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>action(b.dataset.action));document.querySelectorAll('[data-reservation-cancel]').forEach(button=>button.onclick=()=>openReservationCancel(button.dataset.reservationCancel));$('#reservation')?.addEventListener('submit',e=>{e.preventDefault();sessionStorage.setItem('lencia-reservation',JSON.stringify({product:e.submitter.dataset.product,power:$('#power').value}));location.hash='/booking'});document.querySelectorAll('[data-care-action="open"]').forEach(button=>button.onclick=openLensCare);$('#my-settings')?.addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;localStorage.setItem('lencia-profile',JSON.stringify({name:form.elements.namedItem('name').value.trim(),email:form.elements.namedItem('email').value.trim()}));const status=form.querySelector('[role="status"]')||form.appendChild(document.createElement('p'));status.setAttribute('role','status');status.textContent='설정이 저장되었습니다.'});bindTryOn();}
async function action(a){if(a==='all'){filter='전체';query='';if(location.hash==='#/shop')render();else location.hash='/shop'}if(a==='search')openLensSearch();if(a==='account')modal(`<h2>저장한 렌즈</h2>${products.filter(p=>saved().includes(p.id)).map(p=>`<p><a href="#/product/${p.id}" onclick="document.querySelector('dialog').close()">${p.name}</a></p>`).join('')||'<p>상품의 하트를 눌러 렌즈를 저장하세요.</p>'}`);if(a==='instagram'){if(config.instagram)window.open(config.instagram,'_blank','noopener');else modal('<h2>Instagram</h2><p>공식 Instagram 계정 연결을 준비 중입니다.</p>')}if(a==='gallery'){const detailImage=$('.detail-image[data-gallery]');if(detailImage){const step=Number(detailImage.querySelector('[data-action="gallery"]')?.dataset.galleryStep||1);const thumbs=[...document.querySelectorAll('.detail-thumb[data-gallery-index]')];const current=Number(detailImage.dataset.galleryIndex||0);const index=thumbs.length?(current+step+thumbs.length)%thumbs.length:0;const target=thumbs.find(item=>Number(item.dataset.galleryIndex)===index);if(target){target.click();return}}const img=$('#model'),other=img.dataset.other==='yes';img.src=asset(other?'1-imgUnknown372':'0-imgUnknown141');img.dataset.other=other?'no':'yes';$('.image-count').textContent=other?'1 / 2':'2 / 2';}if(a==='camera'){startTryOnCamera()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action="account"]');if(!b)return;e.preventDefault();e.stopPropagation();location.hash='/mypage';},true);document.addEventListener('click',e=>{if(e.target.closest('[data-like]'))e.preventDefault();},true);document.addEventListener('click',e=>{const stepButton=e.target.closest('[data-gallery-step]');if(stepButton&&!e.target.closest('.detail-thumb')){const detailImage=$('.detail-image[data-gallery]');const thumbs=[...document.querySelectorAll('.detail-thumb[data-gallery-index]')];const step=Number(stepButton.dataset.galleryStep||0);const current=Number(detailImage?.dataset.galleryIndex||0);const nextIndex=thumbs.length?(current+step+thumbs.length)%thumbs.length:0;const target=thumbs.find(item=>Number(item.dataset.galleryIndex)===nextIndex);if(target){target.click();return}}const b=e.target.closest('[data-detail-image]');if(!b)return;const img=$('#model');if(!img)return;img.src=b.dataset.detailImage;img.alt=b.dataset.imageAlt||img.alt;const count=$('.image-count');if(count&&b.dataset.imageCount)count.textContent=b.dataset.imageCount;const detailImage=$('.detail-image[data-gallery]');if(detailImage&&b.dataset.galleryIndex!=null)detailImage.dataset.galleryIndex=b.dataset.galleryIndex;document.querySelectorAll('.detail-thumb').forEach(t=>t.classList.toggle('is-active',t===b));});$('.close').onclick=()=>$('#dialog').close();$('#dialog').addEventListener('click',event=>{if(event.target!==$('#dialog'))return;const dialog=$('#dialog');if(dialog.classList.contains('search-dialog')||dialog.classList.contains('reservation-cancel-dialog'))dialog.close()});document.addEventListener('submit',event=>{if(event.target?.id!=='booking-form')return;const selected=event.target.querySelector('[data-booking-product][aria-pressed="true"]');if(selected){try{localStorage.setItem('lencia-lens-care-product',selected.dataset.bookingProduct)}catch{}}},true);window.addEventListener('hashchange',render);render();
window.addEventListener('hashchange',()=>{cleanupAboutPdf();if($('.about-pdf'))initAboutPdf()});
if($('.about-pdf'))initAboutPdf();

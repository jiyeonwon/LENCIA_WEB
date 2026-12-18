export const config = {
  brandFilm: 'assets/video/brand-film.mp4',
  instagram: '', // 공식 계정 URL
  appDownloadUrl: '', // 공식 앱 다운로드 URL이 제공되면 여기에 입력
  // 레퍼런스 기반 미리보기. 운영 전 실제 정보·좌표·예약 URL로 교체.
  stores: [
    {id:'seongsu', name:'LENCIA 성수 플래그십 스토어', region:'서울', type:'플래그십', address:'서울특별시 성동구 연무장길 27', hours:'매일 11:00 – 20:00', phone:'02-3456-7890', lat:37.5445, lng:127.0528, image:'assets/images/store-seongsu.png', referencePhoto:'seongsu', preview:true},
    {id:'hongdae', name:'LENCIA 홍대 스토어', region:'서울', type:'로드숍', address:'서울특별시 마포구 어울마당로 144', hours:'매일 11:30 – 21:00', phone:'02-334-5678', lat:37.5567, lng:126.9241, image:'assets/images/store-hongdae.png', referencePhoto:'hongdae', preview:true},
    {id:'seomyeon', name:'LENCIA 서면 스토어', region:'부산', type:'로드숍', address:'부산광역시 부산진구 중앙대로 672', hours:'매일 11:00 – 20:30', phone:'051-802-1234', lat:35.1535, lng:129.0595, image:'assets/images/store-seomyeon.png', referencePhoto:'seomyeon', preview:true},
  ],
  storeMap: {
    tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  about: {vision: '', identityImages: []},
};

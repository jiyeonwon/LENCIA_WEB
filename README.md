# LENCIA

Figma 지정 데스크톱 3개 화면을 기반으로 구현한 정적 웹사이트입니다. 디자인 분석은 `design.md`에 있습니다.

## 로컬 실행
Node.js 22 이상에서:

```sh
npm install
npm run dev
```

http://127.0.0.1:5173 에 접속합니다. 런타임 외부 패키지는 없습니다. `npm install`은 DOM 테스트용 개발 의존성 설치입니다.

- 홈: `/#/`
- 상품 목록: `/#/shop`
- 지정 상세: `/#/product/glacier`
- 가상 피팅: `/#/try-on`
- 매장 안내: `/#/stores`
- 브랜드 소개: `/#/about`

## 검증 및 배포

```sh
npm run check
npm test
npm run build
npm run preview
```

`dist/`를 Netlify, Cloudflare Pages, GitHub Pages 등의 정적 호스팅에 업로드합니다. 해시 라우팅으로 별도 서버 rewrite가 필요 없습니다. 공개 배포는 수행하지 않았습니다.

## 교체할 자료
`config.js`에서 설정합니다.

- `brandFilm`: `assets/video/brand-film.mp4` 등의 로컬 경로. 파일이 설정되면 자동재생·음소거·반복재생·인라인 재생. 현재 브랜드 필름은 로컬 MP4로 연결되어 있습니다. 영상은 16:9 비율로 화면 가로 전체를 채우며, 음소거 상태로 자동·반복 재생합니다. 호버나 클릭으로 재생 상태가 변경되지 않습니다.
- `instagram`: 검증된 공식 Instagram URL. 미설정 시 안내 창.
- `stores`: 실제 매장 `{ name, address, mapUrl }` 목록. Figma의 샘플 매장을 실제 매장으로 등록하지 않았습니다.
- `about.vision`, `about.identityImages`: 브랜드 비전과 장표 경로.

푸터의 전화번호와 회사 정보는 Figma에 적힌 내용을 재현한 것입니다. 공개 운영 전 실제 연락처로 확인·교체하세요. 약관·개인정보처리방침·공지·FAQ는 실제 원문을 추가해야 합니다.

## 구현 범위와 서비스 연결
검색, 카테고리 선택, 브라우저 찜 저장, 상품 상세 이동, 0.00~-8.00 도수 선택, 이미지 전환, 사진 업로드, 카메라 접근, 원본 착용 이미지 비교가 구현되어 있습니다. 상품 카테고리 데이터는 원데이만 제공되어 다른 카테고리는 빈 결과를 표시합니다.

구매 예약 버튼은 선택값을 sessionStorage에 보관하고 매장 안내로 연결합니다. 예약 서버가 없으므로 실제 접수·결제는 하지 않습니다. 피팅 엔진은 미연결이며 업로드 사진의 눈동자를 합성하지 않습니다. 피팅 UI는 Figma의 시뮬레이션 상태를 명시합니다. 사진은 서버로 전송하지 않습니다. 카메라는 localhost 또는 HTTPS 및 사용자 권한이 필요합니다.

상세 원본에는 1/6이라고 표시되지만 제공된 해당 상품 사진은 모델·눈 클로즈업 두 장이므로 실제 갤러리는 1/2로 표시했습니다. 나머지 네 장 확보 시 확장 가능합니다.

## 파일 구조
- `app.js`: 공통 헤더/푸터, 페이지 렌더러, 상호작용
- `styles.css`: CSS Variables, 레이아웃, 모바일 대응
- `assets/images`, `assets/icons`, `assets/fonts`, `assets/video`: 로컬 에셋
- `reference/`: Figma MCP 추출 참고 데이터 (빌드 제외)
- `scripts/`: 정적 개발 서버, 빌드, DOM 검사

## 검수 제한
Figma MCP로 최신 홈 프레임과 그라데이션 속성을 확인했습니다. Chrome 데스크톱에서 영상, 컬렉션 이미지·타이포그래피·CTA를 확인했고 8개 경로의 DOM 기능 테스트와 빌드를 통과했습니다. 모바일 반응형 CSS는 적용되어 있으며 실제 모바일 기기 시각 검수는 남아 있습니다.

## Store views
Routes: `#/stores` and `#/stores/map/:id`. Both share `config.stores`, filters, details and reservation drafts. The existing header is unchanged; store views have no global footer. Three reference records are clearly marked previews with approximate coordinates. Replace them with verified records and booking URLs before accepting real reservations. See `assets/stores/README.md`. Chrome list photos and map/detail rendering were checked; DOM regression tests and build passed.

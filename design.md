# LENCIA 디자인 구현 기준

분석일: 2026-12-04. Figma MCP 실제 프레임 및 속성 조회 기반.
원본: https://www.figma.com/design/EK4eSpXgvZV1hhWu9liQva

## 기준과 우선순위
- 홈 `2255:7836`: 1920 × 2960.
- 샵 `2255:8007`: 1920 × 1554.
- 구매 상세 `2255:8411`: 1920 × 1554.
- Design system `2116:2527`: Color System `2116:2847`, Typo System `2116:2769`, Grid System `2254:2537`, Component_System `2116:2529`.
- 모바일 UI 페이지 `2001:645`의 홈 `2254:4903`, 목록 `2254:5067`, 상세 `2254:5135` 참고.
- 지정 웹 프레임의 실제 값 > 연결된 스타일 > 설명 장표. Component_System은 별도 초기 디자인(회색/차콜, 작은 모서리)이며 최신 웹 프레임과 상충하므로 그대로 덮어쓰지 않는다.

## Color System
| 토큰 | HEX | 사용 |
|---|---|---|
| Main Iceblue | #8BBEFF | 주요 버튼, 외곽선 |
| Light Iceblue | #C5DEFF | 퍼스콘 배지, 소셜 버튼 배경 |
| Pale Iceblue | #E2EFFF | 헤더·푸터, 선택 필터 |
| Text Iceblue | #639CE6 | 메뉴, 선택 텍스트 |
| Dark Iceblue | #3F5D83 | 로고, 푸터 메뉴 |
| 신제품 | #E5DEFF | 원본 신제품 배지 |
| Success | #3C75BE | 성공 상태 |
| Warning | #F5A524 | 경고 상태 |
| Error | #FF8585 | 오류 상태 |
| White | #FFFFFF | 페이지·패널 |
| Gray 50 | #F4F5F6 | 보조 배경 |
| Gray 100 | #E6E8EA | 구분선 |
| Gray 200 | #CDD1D5 | 구분선 |
| Gray 300 | #B1B8BE | 입력 테두리 |
| Gray 400 | #8A949E | 비선택 필터 |
| Gray 500 | #6D7882 | 보조 텍스트 |
| Gray 600 | #58616A | 상품 정보 |
| Gray 700 | #464C53 | 보조 강조 |
| Gray 800 | #33363D | 본문 |
| Gray 900 | #1E2124 | 강조 |
| Black (장표) | #080808 | 장표 검정 |

웹 화면에는 #000000 상품명, #0F1114 목록 제목, #292D30 홈 제목, #697276 홈 설명, #D9D9D9 영상 자리표시자도 사용한다. 별도 장식 그라데이션을 추가하지 않는다. 상품 퍼스콘 마크 내부의 원본 그라데이션은 보존한다.

## Typo System
실제 local text styles의 Pretendard 기준. 영문 UI에도 Pretendard를 사용하며 로고만 Outfit ExtraLight(200).
| 스타일 | px | weight | line-height | letter-spacing |
|---|---:|---:|---:|---:|
| Title_b | 28 | 700 | 140% | -2% |
| Heading_b / Heading _sb | 24 | 700 / 600 | 150% | 0 |
| Subhead_b / Subhead_sb | 20 | 700 / 600 | 140% | -2% |
| Body1_sb | 16 | 600 | 140% | -2% |
| Body1_m | 16 | 500 | 150% | -2% |
| Body2_sb/m/r | 14 | 600/500/400 | 140% | -2% |
| Caption_sb/m | 12 | 600/500 | 140% | -2% |

Typo 장표의 Title 24, Heading 20, Subhead 16 및 '-0.2%' 설명은 실제 스타일과 다르다. 실제 속성 -2%는 CSS -0.02em이다.
웹 확대 적용값: 로고 48/200/1.4/-0.96px, 메뉴 20/600/1.4/-0.4px, 홈 제목 60/500/1.5, 홈 설명·상품명 36.964, 컬렉션 버튼 36, 목록 제목 28.936, 목록 상품명·가격 25.595, 목록 정보 21.939, 상세 상품명·가격 32.612, 상세 버튼 24/700/1.5.

## Grid System
- Desktop: max 1920, min 표기 1440, 12 columns, stretch, margin 120, gutter 24. 1920 기준 콘텐츠 1680, 열 너비 118.
- 실제 세 웹 프레임의 layoutGrids가 위 값과 일치한다.
- 헤더 111 높이. 내비 x120/y144. 영상 x125/y204/1675×909.
- 홈 컬렉션 x123/y1235/1675×1153. 내부 폭1296, 상단120, 좌190, 하단118. 영상 이후 간격122. 푸터 y2510/높이450.
- 목록 제목 y252, 필터 y326, 상품 y434. 5열, 카드 약310.8, 두 번째 줄 y990.
- 상세 패널 x126/y449/1668×1039. 이미지 x238/y548/616×821. 정보 x972/y548/710.
- Mobile: 390×844, layoutGrids는 비어 있다. 별도 명시 Mobile Grid 프레임은 Design system에 없다. 실제 화면에서 margin24, 콘텐츠342, 상품2열(166 + gutter10 +166)을 확인했다. 이를 모바일 규칙으로 사용하며 미확인 column 수를 만들지 않는다.
- 반응형 구현 보간: 1920에서 위 원본 수치, 1440~1920에서 120px 웹 margin 유지 및 내부 유동 배치, 그 아래 콘텐츠 축소, 767px 이하 모바일24px/2열, 상세1열. breakpoint는 웹 구현 판단이며 Figma 명시값은 아니다.

## UI Components
- 공통 Header: Pale Iceblue, Outfit 로고, 원본 검색·사용자 SVG. 메뉴 gap92.
- Home collection: radius32, shadow 0 4 33 rgba(139,190,255,.58). 렌즈 이미지 프레임240.263×292.628/radius32.216, 원본 회전·크롭 유지. 버튼1296×125/radius28/border3.109.
- Product card: 이미지310.8×246.812/radius9.647. 이미지 하단 텍스트 간격25.595, 텍스트 그룹 간격14.626. 렌즈 오버레이80.395, 원본 이미지 크롭 유지.
- Filter: radius34.723, border1.447, 좌우30.383, 글자17.362. selected Pale/Text Iceblue, default Gray400.
- Detail: radius32, shadow0 4 27.1 4 rgba(139,190,255,.58), 이미지 radius12. 버튼348×94/radius20/border2/gap14. select height51/radius4/border1 Gray300.
- Footer: 높이450, 상단71, 3개 링크 가로 정렬, 정보14px, 소셜80×80/radius40/gap38.
- 초기 Component_System에 8pt spacing, 최소44px 터치, 2px focus 명시. 웹 원본의 개별 간격을 8 배수로 임의 보정하지 않는다. 키보드 포커스2px 적용.

## 기능과 미제공 자료
- MP4 미제공: 원본 회색 영역을 유지하고 config의 영상 경로 설정 시 autoplay/muted/loop/playsinline 사용.
- 모바일 가상 피팅 화면에도 'UI 시뮬레이션 · 실제 피팅 엔진 연결 전' 명시. 사진 업로드·카메라·컬러 비교 UI는 로컬 시뮬레이션으로 구현하며 실제 AI라고 주장하지 않는다.
- 매장 화면은 샘플 데이터이며 실제 매장/API 연결 예정. 샘플을 실제 영업 매장으로 표시하지 않는다.
- Instagram 공식 계정 URL 미제공: 설정 가능한 링크, 미설정 시 계정 미등록 안내.
- 구매 예약 서버 미제공: 선택값을 브라우저에 보관하고 매장 안내로 연결, 실제 접수 성공을 표시하지 않는다.
- About은 브랜드 비전/디자인 시스템/아이덴티티 자료를 넣는 최소 구조. 미제공 브랜드 문구를 창작하지 않는다.

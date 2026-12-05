# 해피레인 투어 & 골프 — 호주·뉴질랜드 골프 전문 사이트

순수 HTML/CSS/JS 정적 사이트입니다. 빌드 과정이 없고, `site-happyrain/` 폴더를 그대로 올리면 됩니다.

## 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 메인(히어로, 호주·뉴질랜드 요약, 왜 해피레인, 상담 절차, 상담 안내) |
| `australia.html` | 시드니 링크스 5박 7일 · 골드코스트·시드니 골프 & 관광 7일 |
| `newzealand.html` | 북섬 5박 7일 · 남섬 퀸스타운 6박 8일 |
| `404.html` | 없는 주소 안내 |
| `css/style.css` | 전체 스타일(딥 그린·골드·아이보리) |
| `js/main.js` | 헤더 스크롤, 모바일 메뉴, 등장 애니메이션 |
| `assets/` | 사이트 이미지 4장 + 파비콘 |
| `CNAME` | `www.happyrain.co.kr` (호스팅에 맞게 수정) |
| `robots.txt`, `sitemap.xml` | 검색엔진 안내 |

## 배포

### GitHub Pages
1. 이 폴더를 저장소 루트(또는 `docs/`)에 올립니다.
2. Settings → Pages → Branch를 `main` / `/ (root)`로 지정합니다.
3. 커스텀 도메인이 `www.happyrain.co.kr`이면 `CNAME` 파일을 그대로 두고, DNS에 `www` CNAME을 GitHub Pages 주소로 연결합니다.

### Cloudflare Pages
1. 저장소를 연결하고 빌드 명령은 비워 둡니다(정적 파일).
2. 출력 디렉터리를 이 폴더로 지정합니다.
3. Custom domains에서 `www.happyrain.co.kr`을 추가합니다. Cloudflare Pages는 `CNAME` 파일을 사용하지 않으므로 화면에서 직접 설정합니다.

### 도메인을 바꿀 때
- `CNAME` 파일의 주소
- 각 HTML의 `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`
- `sitemap.xml`, `robots.txt`의 주소

를 함께 바꿔 주세요.

## 내용 수정 시

- 전화 `010-8882-2001`, 이메일 `tourdate@nate.com`, 주소는 모든 페이지에 반복되어 있으니 일괄 검색으로 바꾸는 것이 안전합니다.
- 가격은 표기하지 않았습니다. 모든 상품은 "맞춤 견적" 안내이며, 실제 견적 숫자(현지 랜드사 원가·수수료)는 사이트에 넣지 않습니다.
- 일정은 예시이며, 예약 시점에 코스·숙소가 동급으로 바뀔 수 있다는 문구를 각 투어 하단에 두었습니다.

/* =========================================================
   해피 크리스마스 디자인
   주 컬러: 노랑(--yellow) · 베이지(--beige)
   ========================================================= */
:root {
  --yellow: #FFC629;
  --yellow-hover: #FFD75E;
  --beige: #E2CBA4;
  --beige-light: #F8F0E1;
  --brown: #6B4A2B;         /* 링크, 버튼 테두리 */
  --accent-text: #8A5600;   /* 흰 바탕 위 강조 글자 */
  --ink: #33241A;           /* 기본 글자 */
  --muted: #715D4A;
  --line: #DDCDB2;
  --white: #FFFFFF;
  --gutter: clamp(16px, 4vw, 48px);
  --font: "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "Malgun Gothic", sans-serif;
}

/* ---------- 기본 ---------- */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--white); color: var(--ink); font: 400 16px/1.6 var(--font); word-break: keep-all; overflow-wrap: anywhere; }
img { display: block; max-width: 100%; height: auto; }
h1, h2, h3, p, ul, ol, dl, dd { margin: 0; padding: 0; }
ul, ol { list-style: none; }
h1, h2 { font-weight: 800; letter-spacing: -.035em; line-height: 1.2; text-wrap: balance; }
h1 { font-size: clamp(28px, 3.6vw, 44px); }
h2 { font-size: clamp(24px, 2.8vw, 36px); }
a { color: inherit; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 3px solid var(--brown); outline-offset: 3px; }
main:focus, h1:focus { outline: none; }
[hidden] { display: none !important; }

.wrap { width: 100%; max-width: 1600px; margin: 0 auto; padding: 0 var(--gutter); }
.narrow { max-width: 820px; }
.section { padding: clamp(40px, 6vw, 80px) 0; }
.muted { color: var(--muted); font-weight: 400; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.skip { position: absolute; left: 8px; top: -60px; z-index: 50; padding: 10px 16px; background: var(--ink); color: var(--white); }
.skip:focus { top: 8px; }
.text-link { display: inline-block; padding: 8px 0; color: var(--brown); font-weight: 700; text-underline-offset: 4px; }
.notice { margin: 16px 0 28px; padding: 14px 16px; background: var(--beige-light); border-left: 4px solid var(--brown); font-size: 15px; }

/* ---------- 버튼 ---------- */
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 10px 22px; border: 2px solid transparent; border-radius: 4px; font-weight: 700; line-height: 1.3; text-decoration: none; text-align: center; }
.btn-primary { background: var(--yellow); color: var(--ink); }
.btn-primary:hover { background: var(--yellow-hover); }
.btn-dark { background: var(--ink); color: var(--white); }
.btn-dark:hover { background: var(--brown); }
.btn-line { background: var(--white); border-color: var(--brown); color: var(--brown); }
.btn-line:hover { background: var(--beige-light); }
.btn-wide { width: 100%; }
.btn:disabled { background: #EBE2D3; border-color: #EBE2D3; color: var(--muted); cursor: not-allowed; }

/* ---------- 머리말 ---------- */
.site-header { position: relative; z-index: 20; background: var(--white); border-bottom: 1px solid var(--line); }
.header-row { display: grid; grid-template-columns: auto minmax(200px, 420px) auto; align-items: center; justify-content: space-between; gap: 24px; padding-top: 14px; padding-bottom: 10px; }
.logo { display: inline-flex; align-items: center; gap: 8px; font-size: 23px; font-weight: 900; letter-spacing: -.05em; text-decoration: none; white-space: nowrap; }
.search { display: flex; border: 2px solid var(--ink); border-radius: 4px; overflow: hidden; }
.search:focus-within { border-color: var(--brown); }
.search input { flex: 1; min-width: 0; height: 42px; padding: 0 14px; border: 0; outline: 0; background: transparent; }
.search button { flex: none; padding: 0 18px; border: 0; background: var(--ink); color: var(--white); font-weight: 700; }
.search button:hover { background: var(--brown); }
.account { display: flex; gap: 4px; }
.account a { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 10px; font-size: 15px; font-weight: 600; text-decoration: none; white-space: nowrap; }
.account a:hover { color: var(--brown); }
.cart-count { min-width: 22px; padding: 0 6px; border-radius: 11px; background: var(--yellow); font-size: 13px; font-weight: 800; line-height: 22px; text-align: center; }
.site-nav .wrap { display: flex; gap: clamp(14px, 3vw, 36px); }
.site-nav a { padding: 10px 0 11px; border-bottom: 4px solid transparent; font-weight: 700; text-decoration: none; white-space: nowrap; }
.site-nav a:hover { border-color: var(--line); }
.site-nav a[aria-current] { border-color: var(--yellow); }

/* ---------- 첫 화면 슬라이드 ---------- */
.slides { display: grid; overflow: hidden; background: var(--beige); }
.slide { grid-area: 1 / 1; position: relative; display: flex; align-items: center; min-height: clamp(440px, 44vw, 720px); color: var(--ink); opacity: 0; visibility: hidden; transition: opacity 1.2s ease, visibility 0s 1.2s; }
.slide.is-active { opacity: 1; visibility: visible; transition: opacity 1.2s ease, visibility 0s; }
.slide > img { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; object-position: 60% 50%; }
.slide-text { position: relative; width: 100%; max-width: 1600px; margin: 0 auto; padding: 40px var(--gutter); }
.slide h2 { font-size: clamp(34px, 4.1vw, 64px); font-weight: 900; line-height: 1.12; letter-spacing: -.05em; }
.slide p { max-width: 24em; margin: 18px 0 28px; font-size: clamp(16px, 1.3vw, 19px); }
.hero-bar { display: flex; background: var(--ink); color: var(--white); }
.hero-tabs { flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.hero-tabs button { position: relative; min-height: 58px; padding: 8px 4px; border: 0; background: none; color: #DCC9AC; font-weight: 700; }
.hero-tabs button::before, .hero-tabs button::after { content: ""; position: absolute; left: 0; top: 0; width: 100%; height: 4px; background: #5C4737; }
.hero-tabs button::after { background: var(--yellow); transform: scaleX(0); transform-origin: left; }
.hero-tabs button[aria-current] { color: var(--white); }
.hero-tabs button[aria-current]::after { transform: scaleX(1); animation: fill 6s linear; }
.hero.is-paused .hero-tabs button[aria-current]::after { animation: none; }
.hero-tabs button:hover { color: var(--white); }
.hero-bar button:focus-visible { outline-color: var(--yellow); outline-offset: -4px; }
@keyframes fill { from { transform: scaleX(0); } }
.hero-pause { flex: none; width: 58px; border: 0; background: var(--brown); display: grid; place-items: center; }
.hero-pause span { width: 14px; height: 16px; border: solid var(--white); border-width: 0 4px; }
.hero.is-paused .hero-pause span { width: 0; height: 0; border-style: solid; border-width: 9px 0 9px 15px; border-color: transparent transparent transparent var(--white); }

/* ---------- 상품 격자: 노랑/베이지 타일이 틈 없이 이어집니다 ---------- */
.section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
.product-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 40px; }
.product-grid.full { max-width: 1600px; margin: 0 auto; }
.product { position: relative; display: flex; flex-direction: column; }
.product-img { background: var(--beige-light); overflow: hidden; }
.product-img img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.product-info { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-content: start; align-items: end; gap: 2px 12px; padding: 16px clamp(12px, 1.6vw, 24px) 0; }
.product-info h3 { grid-column: 1 / -1; font-size: 17px; font-weight: 700; line-height: 1.4; letter-spacing: -.02em; }
.product-info h3 a { text-decoration: none; }
.product-info h3 a::after { content: ""; position: absolute; inset: 0; }   /* 카드 전체를 눌러도 상세로 이동 */
.product-info h3 a:focus-visible { outline: none; }
.product:has(h3 a:focus-visible) { outline: 3px solid var(--brown); outline-offset: -3px; }
.product:hover h3 { text-decoration: underline; text-underline-offset: 4px; }
.price { font-size: 20px; font-weight: 800; letter-spacing: -.02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.stock-low { grid-column: 1 / -1; color: var(--accent-text); font-size: 14px; font-weight: 600; }
.add { position: relative; z-index: 1; min-width: 60px; min-height: 44px; padding: 0 14px; border: 2px solid var(--ink); border-radius: 4px; background: var(--white); font-weight: 700; }
.add:hover { background: var(--ink); color: var(--white); }
.add:disabled { border-color: var(--line); background: var(--white); color: var(--muted); cursor: not-allowed; }

/* ---------- 등급 안내 ---------- */
.grades { background: var(--beige); padding-bottom: 0; }
.grades-in { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(32px, 6vw, 96px); align-items: end; }
.grades-text { padding-bottom: clamp(40px, 6vw, 80px); }
.grades-text p { max-width: 28em; margin: 16px 0 28px; font-size: 17px; }
.grade-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); align-items: end; }
.grade-steps li { display: flex; flex-direction: column; justify-content: space-between; min-height: calc(120px + var(--rate) * 34px); padding: 16px; background: var(--step); }
.grade-steps b { display: block; font-size: clamp(30px, 3.6vw, 52px); font-weight: 900; line-height: 1; letter-spacing: -.04em; }
.grade-steps strong { display: block; font-size: 18px; }
.grade-steps span { font-size: 14px; line-height: 1.45; }

/* ---------- 목록 필터 ---------- */
.filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }
.filters button { min-height: 44px; padding: 0 16px; border: 2px solid var(--line); border-radius: 4px; background: var(--white); font-weight: 600; }
.filters button:hover { border-color: var(--brown); }
.filters button[aria-pressed="true"] { border-color: var(--ink); background: var(--yellow); }
.sort { flex: none; font-size: 15px; font-weight: 600; white-space: nowrap; }
.sort select { height: 44px; margin-left: 6px; padding: 0 8px; border: 2px solid var(--line); border-radius: 4px; background: var(--white); }
.empty { padding: 48px 0; }
.empty p { margin: 8px 0 24px; font-size: 18px; }

/* ---------- 상품 상세 ---------- */
.detail { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(24px, 5vw, 72px); align-items: start; }
.detail > img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.detail h1 { margin: 2px 0 12px; }
.detail .price { font-size: 32px; }
.detail .desc { margin: 20px 0; font-size: 17px; }
.spec { display: grid; grid-template-columns: 6em minmax(0, 1fr); gap: 10px 12px; padding: 20px 0; border-top: 2px solid var(--ink); border-bottom: 1px solid var(--line); }
.spec dt { color: var(--muted); }
.buy-row { display: flex; align-items: center; justify-content: space-between; margin: 24px 0; }
.buy-row strong { font-size: 24px; font-weight: 800; font-variant-numeric: tabular-nums; }
.buy-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.qty { display: inline-flex; border: 2px solid var(--ink); border-radius: 4px; overflow: hidden; }
.qty button { width: 44px; height: 44px; border: 0; background: var(--white); font-size: 20px; line-height: 1; }
.qty button:hover:not(:disabled) { background: var(--beige-light); }
.qty button:disabled { color: #BFAE98; cursor: not-allowed; }
.qty output { min-width: 40px; font-weight: 700; line-height: 44px; text-align: center; font-variant-numeric: tabular-nums; }

/* ---------- 장바구니, 결제 ---------- */
.split { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: clamp(28px, 5vw, 72px); align-items: start; margin-top: 28px; }
.split h2, .mypage-sec h2 { margin-bottom: 16px; font-size: 22px; }
.split .field + h2 { margin-top: 40px; }
.cart-item { display: grid; grid-template-columns: 112px minmax(0, 1fr) auto; gap: 6px 20px; align-items: center; padding: 20px 0; border-bottom: 1px solid var(--line); }
.cart-item:first-child { border-top: 2px solid var(--ink); }
.cart-item > a { grid-row: 1 / 3; }
.cart-item img { width: 112px; aspect-ratio: 1; }
.cart-item h3 { font-size: 17px; }
.cart-item h3 a { text-decoration: none; }
.cart-item .line-total { text-align: right; }
.cart-item .controls { display: flex; align-items: center; gap: 8px; }
.remove { flex: none; min-height: 44px; white-space: nowrap; padding: 0 10px; border: 0; background: none; color: var(--muted); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.remove:hover { color: var(--accent-text); }
.summary { padding: 24px; background: var(--beige-light); }
.summary h2 { font-size: 20px; }
.summary ul { margin-bottom: 14px; padding-bottom: 14px; border-bottom: 1px solid var(--line); font-size: 15px; }
.row { display: flex; justify-content: space-between; gap: 16px; padding: 5px 0; }
.row > :last-child { flex: none; font-variant-numeric: tabular-nums; }
.row.total { margin-top: 10px; padding-top: 14px; border-top: 2px solid var(--ink); font-size: 20px; font-weight: 800; }
.row.earn { margin-bottom: 18px; color: var(--accent-text); font-weight: 600; }

/* ---------- 입력 폼 ---------- */
.form-page { max-width: 520px; }
.form-page h1 { margin-bottom: 24px; }
.form-page h1 + .notice { margin-top: 0; }
.field { margin-bottom: 18px; }
.field label { display: block; margin-bottom: 6px; font-weight: 700; }
.field input { width: 100%; height: 50px; padding: 0 14px; border: 2px solid var(--line); border-radius: 4px; background: var(--white); }
.field input:focus { border-color: var(--brown); outline: none; }
.field input[aria-invalid="true"] { border-color: var(--accent-text); }
.error { color: var(--accent-text); font-size: 14px; font-weight: 600; }
.error:not(:empty) { margin-top: 6px; }
.inline { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
.form-foot { margin-top: 20px; }

/* ---------- 주문 완료, 마이페이지 ---------- */
.order-lead { margin: 12px 0 28px; font-size: 18px; }
.order-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
.my-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
.my-status { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.my-status > div { padding: clamp(20px, 3vw, 36px); }
.my-status > :first-child { background: var(--beige); }
.my-status > :last-child { background: var(--yellow); }
.my-status b { display: block; margin-bottom: 8px; font-size: clamp(30px, 4vw, 52px); font-weight: 900; line-height: 1.2; letter-spacing: -.04em; }
.meter { height: 8px; margin: 14px 0 8px; background: #C4A778; }
.meter span { display: block; height: 100%; background: var(--ink); }
.mypage-sec { margin-top: 48px; }
.order-card { border-bottom: 1px solid var(--line); }
.order-card:first-child { border-top: 2px solid var(--ink); }
.order-card summary { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 16px; padding: 16px 0; cursor: pointer; list-style: none; }
.order-card summary::-webkit-details-marker { display: none; }
.order-card summary > :nth-child(even) { text-align: right; }
.order-card summary .more { color: var(--brown); font-weight: 600; }
.order-card[open] summary .more { visibility: hidden; }
.order-card .order-detail { margin-bottom: 20px; padding: 18px 20px; background: var(--beige-light); }
.point-log li { display: grid; grid-template-columns: 7em minmax(0, 1fr) auto; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line); }
.point-log li:first-child { border-top: 2px solid var(--ink); }
.point-log .plus { color: var(--brown); font-weight: 700; }
.point-log .minus { color: var(--accent-text); font-weight: 700; }

/* ---------- 꼬리말, 알림 ---------- */
.site-footer { padding: 36px 0 44px; background: var(--ink); color: #DCC9AC; font-size: 15px; }
.footer-name { margin-bottom: 4px; color: var(--white); font-size: 18px; font-weight: 800; }
.toast { position: fixed; left: 50%; bottom: 24px; z-index: 60; width: max-content; max-width: calc(100% - 32px); padding: 14px 20px; border-radius: 4px; background: var(--ink); color: var(--white); font-weight: 600; box-shadow: 0 0 0 2px var(--yellow); transform: translate(-50%, 20px); opacity: 0; visibility: hidden; transition: opacity .2s, transform .2s, visibility 0s .2s; }
.toast.is-on { opacity: 1; visibility: visible; transform: translate(-50%, 0); transition: opacity .2s, transform .2s; }

/* ---------- 태블릿 ---------- */
@media (max-width: 960px) {
  .slide p { max-width: 17em; }
  .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 32px; }
  .grades-in { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .split { grid-template-columns: minmax(0, 1fr); }
}

/* ---------- 모바일 ---------- */
@media (max-width: 760px) {
  .header-row { grid-template-columns: minmax(0, 1fr) auto; gap: 8px; padding-top: 8px; }
  .search { grid-column: 1 / -1; grid-row: 2; }
  .logo { font-size: 18px; gap: 6px; }
  .logo img { width: 32px; height: 32px; }
  .account { gap: 0; margin-right: -6px; }
  .account a { padding: 0 6px; font-size: 14px; }
  .site-nav .wrap { justify-content: space-between; gap: 8px; }
  .site-nav a { font-size: 15px; }

  .slide { flex-direction: column; align-items: stretch; min-height: 0; background: var(--beige); }
  .slide[data-tone="yellow"] { background: var(--yellow); }
  .slide > img { position: static; height: auto; aspect-ratio: 1.08; object-position: var(--focus, 72%) 50%; }
  .slide:nth-child(2) { --focus: 74%; }
  .slide:nth-child(4) { --focus: 80%; }
  .slide-text { padding-top: 24px; padding-bottom: 28px; }
  .slide p { max-width: 24em; margin: 12px 0 20px; }
  .hero-tabs button { font-size: 14px; line-height: 1.3; }
  .hero-pause { width: 44px; }

  .product-info { display: flex; flex-direction: column; align-items: stretch; padding-top: 12px; }
  .product-info h3 { font-size: 16px; }
  .product-info .price { font-size: 18px; }
  .product-info .price { margin-bottom: 8px; }
  .add { width: 100%; margin-top: auto; }
  .detail { grid-template-columns: minmax(0, 1fr); }
  .detail > img { width: calc(100% + var(--gutter) * 2); max-width: none; margin: calc(clamp(40px, 6vw, 80px) * -1) calc(var(--gutter) * -1) 0; }

  .grade-steps { margin: 0 calc(var(--gutter) * -1); }
  .grade-steps li { min-height: calc(130px + var(--rate) * 16px); padding: 12px 10px; }
  .grade-steps strong { font-size: 16px; }
  .grade-steps span { font-size: 13px; }

  .cart-item { grid-template-columns: 88px minmax(0, 1fr); gap: 4px 14px; }
  .cart-item > a { grid-row: 1 / 4; align-self: start; }
  .cart-item img { width: 88px; }
  .cart-item .line-total { grid-column: 2; text-align: left; }
  .cart-item .controls { grid-column: 2; justify-content: space-between; }
  .my-status { grid-template-columns: minmax(0, 1fr); }
  .point-log li { grid-template-columns: minmax(0, 1fr) auto; gap: 0 12px; }
  .point-log li time { grid-column: 1 / -1; font-size: 14px; }
}

/* 움직임을 줄이도록 설정한 사용자 배려 */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}

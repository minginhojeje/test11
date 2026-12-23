/* =========================================================
   1. 데이터 (나중에 데이터베이스로 옮길 부분)
   ========================================================= */

// 상품 분류
const CATEGORIES = ["미니트리", "리스", "오너먼트 장식품", "홈파티 용품"];

// 상품
const PRODUCTS = [
  { id: 1, name: "전나무 미니트리 45cm", category: "미니트리", price: 32000, stock: 30, image: "./img/product-1.jpg", size: "높이 45cm", contents: "트리 1개, 베이지 화분, 볼 장식, 전구", desc: "진한 초록 잎에 노랑과 베이지 볼을 달아 둔 트리예요. 꺼내서 가지만 펴면 바로 놓을 수 있어요." },
  { id: 2, name: "화이트 스노우 미니트리 60cm", category: "미니트리", price: 45000, stock: 18, image: "./img/product-2.jpg", size: "높이 60cm", contents: "트리 1개, 나무 화분, 볼 장식, 전구", desc: "눈이 내려앉은 듯한 흰 트리입니다. 색이 있는 벽 앞에 두면 특히 잘 보여요." },
  { id: 3, name: "오렌지 솔방울 리스", category: "리스", price: 38000, stock: 20, image: "./img/product-3.jpg", size: "지름 40cm", contents: "리스 1개", desc: "오렌지 단면 장식 7개와 솔방울을 전나무 가지에 둘렀어요. 현관문이나 거실 벽에 어울립니다." },
  { id: 4, name: "옐로베리 유칼립투스 리스", category: "리스", price: 42000, stock: 14, image: "./img/product-4.jpg", size: "지름 42cm", contents: "리스 1개", desc: "회녹색 잎 사이에 노란 열매를 넣었어요. 크리스마스가 지나도 겨울 내내 걸어 두기 좋습니다." },
  { id: 5, name: "유리볼 오너먼트 9개 세트", category: "오너먼트 장식품", price: 24000, stock: 40, image: "./img/product-5.jpg", size: "지름 4~8cm", contents: "유리볼 9개 (노랑, 베이지, 모카, 화이트, 골드)", desc: "크기가 다른 유리볼을 모았어요. 트리에 달아도, 유리 볼에 담아 식탁에 올려도 예쁩니다." },
  { id: 6, name: "나무 별 오너먼트 6개 세트", category: "오너먼트 장식품", price: 16000, stock: 35, image: "./img/product-6.jpg", size: "폭 7cm", contents: "나무 별 6개, 걸이 끈", desc: "나뭇결 그대로인 별과 모카, 화이트로 칠한 별이 섞여 있어요. 가벼워서 창가나 커튼 봉에 걸기 쉽습니다." },
  { id: 7, name: "골드 촛대 3개 세트", category: "홈파티 용품", price: 36000, stock: 5, image: "./img/product-7.jpg", size: "높이 14, 19, 24cm", contents: "촛대 3개, 노란 양초 3개", desc: "높이가 다른 촛대 세 개를 나란히 두면 식탁 가운데가 꽉 차 보여요. 양초가 함께 들어 있습니다." },
  { id: 8, name: "홈파티 테이블웨어 6종 세트", category: "홈파티 용품", price: 54000, stock: 12, image: "./img/product-8.jpg", size: "접시 21, 28cm / 머그 350ml", contents: "접시 2개, 머그 2개, 스푼 2개 (쿠키는 연출용)", desc: "화이트 큰 접시와 베이지 작은 접시를 겹쳐 쓰는 세트예요. 디저트와 따뜻한 음료를 함께 내기 좋아요." }
];

// 회원 등급 (minSpent: 누적 결제 금액이 이 값 이상이면 해당 등급, rate: 적립률 %)
const GRADES = [
  { id: 1, name: "눈꽃", minSpent: 0, rate: 1 },
  { id: 2, name: "솔방울", minSpent: 100000, rate: 3 },
  { id: 3, name: "별", minSpent: 300000, rate: 5 },
  { id: 4, name: "산타", minSpent: 600000, rate: 7 }
];

const JOIN_POINT = 3000;      // 가입 축하 포인트
const SLIDE_TIME = 6000;      // 슬라이드 전환 간격 (6초)

/* =========================================================
   2. 저장소 (지금은 브라우저의 localStorage)
      데이터베이스를 연결할 때는 이 부분의 load / save 를 바꾸면 됩니다.
      users    : { id, email, name, salt, pwHash, points, totalSpent, joinedAt }
      orders   : { id, userId, items, total, usedPoint, payAmount, earnedPoint, rate, ship, createdAt }
      pointLogs: { id, userId, amount, reason, createdAt }
      carts    : { 회원 id 또는 "guest": [{ productId, qty }] }
      sold     : { 상품 id: 팔린 수량 }
   ========================================================= */
const memory = {};            // 저장이 막힌 브라우저에서 쓰는 임시 공간

function load(table, fallback) {
  try {
    const value = localStorage.getItem("happychristmas_" + table);
    return value === null ? (memory[table] ?? fallback) : JSON.parse(value);
  } catch {
    return memory[table] ?? fallback;
  }
}
function save(table, value) {
  memory[table] = value;
  try { localStorage.setItem("happychristmas_" + table, JSON.stringify(value)); } catch { /* 임시 공간만 사용 */ }
}

/* =========================================================
   3. 공통 도구
   ========================================================= */
const $ = (selector) => document.querySelector(selector);
const won = (n) => n.toLocaleString("ko-KR") + "원";
const point = (n) => n.toLocaleString("ko-KR") + "P";
const dateText = (iso) => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" });
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const stockOf = (product) => Math.max(0, product.stock - (load("sold", {})[product.id] || 0));
const go = (path) => { location.hash = path; };

let toastTimer;
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("is-on"), 2600);
}

// 입력칸 아래에 안내 문구를 보여줍니다. errors 예: { joinEmail: "문구" }
function showErrors(form, errors) {
  form.querySelectorAll("[data-error]").forEach((p) => {
    const input = form.elements[p.dataset.error];
    p.id = p.dataset.error + "Error";
    p.textContent = errors[p.dataset.error] || "";
    input.setAttribute("aria-invalid", String(Boolean(errors[p.dataset.error])));
    input.setAttribute("aria-describedby", p.id);
  });
  const first = Object.keys(errors)[0];
  if (first) form.elements[first].focus();
  return !first;
}

/* =========================================================
   4. 회원, 등급, 포인트
   ========================================================= */
const currentUser = () => load("users", []).find((u) => u.id === load("session", null)) || null;
const gradeOf = (spent) => GRADES.filter((g) => spent >= g.minSpent).at(-1);
const earnPoint = (amount, rate) => Math.floor(amount * rate / 100);

// 비밀번호를 그대로 저장하지 않고 되돌릴 수 없는 값으로 바꿉니다.
async function hashPassword(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 100000 }, key, 256);
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
}

function addPointLog(userId, amount, reason) {
  const logs = load("pointLogs", []);
  logs.push({ id: logs.length + 1, userId, amount, reason, createdAt: new Date().toISOString() });
  save("pointLogs", logs);
}

function startSession(user) {
  const guestCart = getCart();             // 로그인 전에 담은 상품을 회원 장바구니로 옮깁니다.
  if (load("session", null) === null && guestCart.length) {
    setCart([]);
    save("session", user.id);
    guestCart.forEach((item) => addToCart(item.productId, item.qty, true));
  }
  save("session", user.id);
}

$("#signupForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.joinName.value.trim();
  const email = form.joinEmail.value.trim().toLowerCase();
  const password = form.joinPw.value;
  const errors = {};
  if (!name) errors.joinName = "이름을 입력해 주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.joinEmail = "이메일을 name@example.com 형태로 입력해 주세요.";
  else if (load("users", []).some((u) => u.email === email)) errors.joinEmail = "이미 가입된 이메일입니다. 로그인해 주세요.";
  if (password.length < 8) errors.joinPw = "비밀번호를 8자 이상 입력해 주세요.";
  if (!errors.joinPw && password !== form.joinPw2.value) errors.joinPw2 = "비밀번호가 서로 다릅니다. 다시 입력해 주세요.";
  if (!showErrors(form, errors)) return;
  if (!crypto.subtle) { toast("https 주소로 접속해야 가입할 수 있어요."); return; }

  const button = form.querySelector("[type=submit]");
  button.disabled = true;
  try {
    const salt = crypto.randomUUID();
    const pwHash = await hashPassword(password, salt);
    const users = load("users", []);
    const user = { id: Math.max(0, ...users.map((u) => u.id)) + 1, email, name, salt, pwHash, points: JOIN_POINT, totalSpent: 0, joinedAt: new Date().toISOString() };
    save("users", [...users, user]);
    addPointLog(user.id, JOIN_POINT, "회원가입 축하 포인트");
    startSession(user);
    form.reset();
    go(nextPath());
    toast(`${name}님, 가입을 환영해요. ${point(JOIN_POINT)}를 드렸어요.`);
  } finally {
    button.disabled = false;
  }
});

$("#loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const email = form.loginEmail.value.trim().toLowerCase();
  const password = form.loginPw.value;
  const errors = {};
  if (!email) errors.loginEmail = "이메일을 입력해 주세요.";
  if (!password) errors.loginPw = "비밀번호를 입력해 주세요.";
  if (!showErrors(form, errors)) return;
  if (!crypto.subtle) { toast("https 주소로 접속해야 로그인할 수 있어요."); return; }

  const user = load("users", []).find((u) => u.email === email);
  if (!user || (await hashPassword(password, user.salt)) !== user.pwHash) {
    showErrors(form, { loginPw: "이메일 또는 비밀번호가 맞지 않습니다." });
    return;
  }
  startSession(user);
  form.reset();
  go(nextPath());
  toast(`${user.name}님, 반가워요.`);
});

function logout() {
  save("session", null);
  go("/");
  toast("로그아웃했어요.");
}

// 로그인이 필요해서 넘어온 경우, 로그인 뒤 원래 화면으로 돌려보냅니다.
function nextPath() {
  const next = parseHash().query.get("next");
  return next && next.startsWith("/") ? next : "/mypage";
}

/* =========================================================
   5. 장바구니
   ========================================================= */
const cartKey = () => load("session", null) ?? "guest";
const getCart = () => (load("carts", {})[cartKey()] || []).filter((item) => findProduct(item.productId));
function setCart(items) {
  save("carts", { ...load("carts", {}), [cartKey()]: items });
  renderHeader();
}

function addToCart(productId, qty, quiet) {
  const product = findProduct(productId);
  const stock = stockOf(product);
  const cart = getCart();
  const item = cart.find((i) => i.productId === product.id);
  const before = item ? item.qty : 0;
  const after = Math.min(stock, before + qty);
  if (after <= before) {
    if (!quiet) toast(stock ? `남은 수량 ${stock}개를 이미 모두 담았어요.` : "품절된 상품이에요.");
    return;
  }
  if (item) item.qty = after; else cart.push({ productId: product.id, qty: after });
  setCart(cart);
  if (!quiet) toast(after < before + qty ? `남은 수량에 맞춰 ${after}개까지만 담았어요.` : "장바구니에 담았어요.");
}

// 장바구니 줄마다 상품 정보와 금액을 붙입니다. (재고보다 많으면 재고에 맞춤)
const cartLines = (items) => items
  .map((item) => {
    const product = findProduct(item.productId);
    const qty = Math.min(item.qty, stockOf(product));
    return { product, qty, sum: product.price * qty };
  });
const sumOf = (lines) => lines.reduce((total, line) => total + line.sum, 0);

/* =========================================================
   6. 화면 그리기
   ========================================================= */
function productCard(product) {
  const stock = stockOf(product);
  return `<li class="product">
    <div class="product-img"><img src="${product.image}" alt="${product.name}" width="900" height="900" loading="lazy"></div>
    <div class="product-info">
      <h3><a href="#/product/${product.id}">${product.name}</a></h3>
      ${stock === 0 ? '<p class="stock-low">품절</p>' : stock <= 5 ? `<p class="stock-low">${stock}개 남음</p>` : ""}
      <p class="price">${won(product.price)}</p>
      <button class="add" type="button" data-add="${product.id}" aria-label="${product.name} 장바구니에 담기" ${stock ? "" : "disabled"}>담기</button>
    </div>
  </li>`;
}

const qtyControl = (qty, max, id) => `<div class="qty" role="group" aria-label="수량">
  <button type="button" data-qty="-1" data-id="${id}" aria-label="수량 줄이기" ${qty <= 1 ? "disabled" : ""}>−</button>
  <output aria-live="polite">${qty}</output>
  <button type="button" data-qty="1" data-id="${id}" aria-label="수량 늘리기" ${qty >= max ? "disabled" : ""}>+</button>
</div>`;

const emptyBox = (message, path, label) => `<div class="empty"><p>${message}</p><a class="btn btn-primary" href="#${path}">${label}</a></div>`;

function renderHeader() {
  const count = cartLines(getCart()).reduce((n, line) => n + line.qty, 0);
  const cartLink = `<a href="#/cart">장바구니 <span class="cart-count" aria-label="${count}개">${count}</span></a>`;
  $("#accountMenu").innerHTML = currentUser()
    ? `<a href="#/mypage">마이페이지</a>${cartLink}`
    : `<a href="#/login">로그인</a>${cartLink}`;
}

function renderHome() {
  $("#homeProducts").innerHTML = PRODUCTS.map(productCard).join("");
  $("#joinPointText").textContent = point(JOIN_POINT);
  const user = currentUser();
  $("#gradeCta").innerHTML = user
    ? '<a class="btn btn-primary" href="#/mypage">내 등급 보기</a>'
    : `<a class="btn btn-primary" href="#/signup">가입하고 ${point(JOIN_POINT)} 받기</a>`;
  const colors = ["#FFFFFF", "#FFEEBB", "#FFDC75", "#FFC629"];
  $("#gradeSteps").innerHTML = GRADES.map((g, i) => `<li style="--rate:${g.rate};--step:${colors[i]}">
    <b>${g.rate}%</b>
    <div><strong>${g.name}</strong><span>${g.minSpent ? `누적 ${g.minSpent / 10000}만원부터` : "가입하면 바로"}</span></div>
  </li>`).join("");
}

function renderProducts(query) {
  const cat = CATEGORIES.includes(query.get("cat")) ? query.get("cat") : "";
  const word = (query.get("q") || "").trim();
  const sort = query.get("sort") || "basic";
  const key = word.toLowerCase().replace(/\s+/g, "");
  const list = PRODUCTS.filter((p) =>
    (!cat || p.category === cat) &&
    (!key || (p.name + p.category + p.desc + p.contents).toLowerCase().replace(/\s+/g, "").includes(key)));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  $("#listTitle").textContent = word ? `‘${word}’ 검색 결과` : cat || "전체 상품";
  $("#listCount").textContent = `상품 ${list.length}개`;
  $("#sortSelect").value = ["low", "high"].includes(sort) ? sort : "basic";
  $("#filters").innerHTML = ["", ...CATEGORIES].map((c) =>
    `<button type="button" data-cat="${c}" aria-pressed="${c === cat}">${c || "전체"}</button>`).join("");
  $("#productList").innerHTML = list.map(productCard).join("");
  $("#listEmpty").innerHTML = list.length ? "" : emptyBox("찾는 상품이 없어요. 검색어를 줄이거나 다른 분류를 골라보세요.", "/products", "상품 전체 보기");
  $("#searchInput").value = word;
}

let detailQty = 1;
function renderProduct(id) {
  const product = findProduct(id);
  if (!product) {
    $("#productDetail").innerHTML = `<h1>상품을 찾을 수 없어요</h1>${emptyBox("주소가 바뀌었거나 없는 상품입니다.", "/products", "상품 전체 보기")}`;
    return;
  }
  const stock = stockOf(product);
  detailQty = Math.max(1, Math.min(detailQty, stock));
  const user = currentUser();
  const grade = gradeOf(user ? user.totalSpent : 0);
  const total = product.price * detailQty;
  $("#productDetail").innerHTML = `<div class="detail">
    <img src="${product.image}" alt="${product.name}" width="900" height="900">
    <div>
      <a class="text-link" href="#/products?cat=${encodeURIComponent(product.category)}">${product.category}</a>
      <h1>${product.name}</h1>
      <p class="price">${won(product.price)}</p>
      <p class="desc">${product.desc}</p>
      <dl class="spec">
        <dt>크기</dt><dd>${product.size}</dd>
        <dt>구성</dt><dd>${product.contents}</dd>
        <dt>재고</dt><dd>${stock ? `${stock}개` : "품절"}</dd>
        <dt>적립</dt><dd>${point(earnPoint(total, grade.rate))} (${grade.name} 등급 ${grade.rate}%)</dd>
      </dl>
      <div class="buy-row">${qtyControl(detailQty, stock, product.id)}<strong>${won(total)}</strong></div>
      <div class="buy-actions">
        <button class="btn btn-line" type="button" data-detail-add="${product.id}" ${stock ? "" : "disabled"}>장바구니 담기</button>
        <button class="btn btn-primary" type="button" data-buy="${product.id}" ${stock ? "" : "disabled"}>${stock ? "바로 구매" : "품절"}</button>
      </div>
    </div>
  </div>`;
}

function renderCart() {
  const lines = cartLines(getCart());
  if (!lines.length) {
    $("#cartBody").innerHTML = emptyBox("아직 담은 상품이 없어요.", "/products", "상품 보러 가기");
    return;
  }
  const user = currentUser();
  const grade = gradeOf(user ? user.totalSpent : 0);
  const total = sumOf(lines);
  $("#cartBody").innerHTML = `<div class="split">
    <ul>${lines.map(({ product, qty, sum }) => `<li class="cart-item">
      <a href="#/product/${product.id}" tabindex="-1" aria-hidden="true"><img src="${product.image}" alt="" width="112" height="112"></a>
      <h3><a href="#/product/${product.id}">${product.name}</a></h3>
      <p class="price line-total">${qty ? won(sum) : "품절"}</p>
      <div class="controls">
        ${qty ? qtyControl(qty, stockOf(product), product.id) : '<span class="muted">지금은 살 수 없어요.</span>'}
        <button class="remove" type="button" data-remove="${product.id}" aria-label="${product.name} 삭제">삭제</button>
      </div>
    </li>`).join("")}</ul>
    <aside class="summary" aria-label="합계">
      <h2>합계</h2>
      <p class="row"><span>상품 수량</span><span>${lines.reduce((n, l) => n + l.qty, 0)}개</span></p>
      <p class="row total"><span>합계 금액</span><span>${won(total)}</span></p>
      <p class="row earn"><span>적립 예정 (${grade.name} ${grade.rate}%)</span><span>${point(earnPoint(total, grade.rate))}</span></p>
      <button class="btn btn-primary btn-wide" type="button" data-checkout ${total ? "" : "disabled"}>주문하기</button>
      ${user ? "" : '<p class="muted form-foot">주문하려면 로그인이 필요해요.</p>'}
    </aside>
  </div>`;
}

/* ---------- 체험 결제 ---------- */
// 바로 구매(?buy=상품id&qty=수량)면 그 상품만, 아니면 장바구니 전체를 결제합니다.
function checkoutLines() {
  const { query } = parseHash();
  const product = findProduct(query.get("buy"));
  const items = product
    ? [{ productId: product.id, qty: Math.max(1, Math.floor(Number(query.get("qty"))) || 1) }]
    : getCart();
  return { direct: Boolean(product), lines: cartLines(items).filter((line) => line.qty > 0) };
}
const usedPointInput = () => Number($("#usePoint").value.replace(/[^\d]/g, "")) || 0;

function renderCheckout(resetForm) {
  const user = currentUser();
  const { lines } = checkoutLines();
  if (!lines.length) { go("/cart"); return; }
  const form = $("#checkoutForm");
  const total = sumOf(lines);
  if (resetForm) {
    const lastShip = load("orders", []).filter((o) => o.userId === user.id).at(-1)?.ship;
    form.reset();
    form.shipName.value = lastShip?.name || user.name;
    form.shipPhone.value = lastShip?.phone || "";
    form.shipAddress.value = lastShip?.address || "";
    showErrors(form, {});
  }
  const used = Math.min(usedPointInput(), user.points, total);
  const pay = total - used;
  const grade = gradeOf(user.totalSpent);
  $("#myPointText").textContent = `보유 ${point(user.points)}`;
  $("#checkoutSummary").innerHTML = `<h2>주문 상품</h2>
    <ul>${lines.map((l) => `<li class="row"><span>${l.product.name}&nbsp;×&nbsp;${l.qty}</span><span>${won(l.sum)}</span></li>`).join("")}</ul>
    <p class="row"><span>상품 합계</span><span>${won(total)}</span></p>
    <p class="row"><span>포인트 사용</span><span>${used ? "-" : ""}${point(used)}</span></p>
    <p class="row total"><span>결제 금액</span><span>${won(pay)}</span></p>
    <p class="row earn"><span>적립 예정 (${grade.name} ${grade.rate}%)</span><span>${point(earnPoint(pay, grade.rate))}</span></p>
    <button class="btn btn-primary btn-wide" type="submit">체험 결제하기</button>`;
}

$("#usePoint").addEventListener("input", (event) => {
  const max = Math.min(currentUser().points, sumOf(checkoutLines().lines));
  const value = usedPointInput();
  event.target.value = Math.min(value, max);
  const message = value > max ? `최대 ${point(max)}까지 쓸 수 있어요.` : "";
  $('[data-error="usePoint"]').textContent = message;
  renderCheckout(false);
});
$("#useAllPoint").addEventListener("click", () => {
  $("#usePoint").value = Math.min(currentUser().points, sumOf(checkoutLines().lines));
  $('[data-error="usePoint"]').textContent = "";
  renderCheckout(false);
});

$("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const ship = { name: form.shipName.value.trim(), phone: form.shipPhone.value.trim(), address: form.shipAddress.value.trim() };
  const errors = {};
  if (!ship.name) errors.shipName = "받는 분 이름을 입력해 주세요.";
  if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(ship.phone)) errors.shipPhone = "연락처를 010-0000-0000 형태로 입력해 주세요.";
  if (!ship.address) errors.shipAddress = "주소를 입력해 주세요.";
  if (!showErrors(form, errors)) return;

  const user = currentUser();
  if (!user) { go("/login?next=/checkout"); return; }
  const { direct, lines } = checkoutLines();
  if (!lines.length) { go("/cart"); return; }

  const total = sumOf(lines);
  const usedPoint = Math.min(usedPointInput(), user.points, total);
  const payAmount = total - usedPoint;
  const grade = gradeOf(user.totalSpent);           // 결제 시점의 등급으로 적립합니다.
  const earnedPoint = earnPoint(payAmount, grade.rate);
  const orders = load("orders", []);
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const order = {
    id: `HC${ymd}-${String(orders.length + 1).padStart(4, "0")}`,
    userId: user.id,
    items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, price: l.product.price, qty: l.qty })),
    total, usedPoint, payAmount, earnedPoint, rate: grade.rate, ship, createdAt: now.toISOString()
  };
  save("orders", [...orders, order]);

  const sold = load("sold", {});
  lines.forEach((l) => { sold[l.product.id] = (sold[l.product.id] || 0) + l.qty; });
  save("sold", sold);

  user.points += earnedPoint - usedPoint;
  user.totalSpent += payAmount;
  save("users", load("users", []).map((u) => (u.id === user.id ? user : u)));
  if (usedPoint) addPointLog(user.id, -usedPoint, `주문 ${order.id} 사용`);
  if (earnedPoint) addPointLog(user.id, earnedPoint, `주문 ${order.id} 적립 (${grade.rate}%)`);
  if (!direct) setCart([]);

  // 뒤로 가기로 결제 화면에 다시 들어오지 않도록 주소를 바꿔 끼웁니다.
  location.replace("#/order/" + order.id);
  const newGrade = gradeOf(user.totalSpent);
  toast(newGrade.id > grade.id ? `${newGrade.name} 등급이 됐어요. 다음 주문부터 ${newGrade.rate}% 적립됩니다.` : "체험 결제를 마쳤어요.");
});

const orderDetail = (order) => `
  ${order.items.map((i) => `<p class="row"><span>${esc(i.name)}&nbsp;×&nbsp;${i.qty}</span><span>${won(i.price * i.qty)}</span></p>`).join("")}
  <p class="row"><span>포인트 사용</span><span>${order.usedPoint ? "-" : ""}${point(order.usedPoint)}</span></p>
  <p class="row total"><span>결제 금액</span><span>${won(order.payAmount)}</span></p>
  <p class="row earn"><span>적립 (${order.rate}%)</span><span>${point(order.earnedPoint)}</span></p>
  <p>${esc(order.ship.name)}, ${esc(order.ship.phone)}<br>${esc(order.ship.address)}</p>`;

function renderOrder(id) {
  const user = currentUser();
  const order = load("orders", []).find((o) => o.id === id && o.userId === user.id);
  $("#orderBody").innerHTML = order
    ? `<h1>주문이 완료됐어요</h1>
      <p class="order-lead">주문번호 <strong>${order.id}</strong><br>체험 결제라서 실제 결제와 배송은 없습니다.</p>
      <div class="summary">${orderDetail(order)}</div>
      <div class="order-actions"><a class="btn btn-primary" href="#/mypage">주문 내역 보기</a><a class="btn btn-line" href="#/products">쇼핑 계속하기</a></div>`
    : `<h1>주문을 찾을 수 없어요</h1>${emptyBox("주문번호를 확인해 주세요.", "/mypage", "주문 내역 보기")}`;
}

/* ---------- 마이페이지 ---------- */
function renderMypage() {
  const user = currentUser();
  const grade = gradeOf(user.totalSpent);
  const next = GRADES.find((g) => g.minSpent > user.totalSpent);
  const progress = next ? Math.floor((user.totalSpent - grade.minSpent) / (next.minSpent - grade.minSpent) * 100) : 100;
  const orders = load("orders", []).filter((o) => o.userId === user.id).reverse();
  const logs = load("pointLogs", []).filter((l) => l.userId === user.id).reverse();
  $("#mypageBody").innerHTML = `
    <div class="my-head">
      <div><h1>${esc(user.name)}님의 마이페이지</h1><p class="muted">${esc(user.email)}</p></div>
      <button class="remove" type="button" data-logout>로그아웃</button>
    </div>
    <div class="my-status">
      <div>
        <p>회원 등급</p><b>${grade.name}</b>
        <div class="meter" aria-hidden="true"><span style="width:${progress}%"></span></div>
        <p>결제 금액의 ${grade.rate}% 적립. ${next ? `${won(next.minSpent - user.totalSpent)} 더 결제하면 ${next.name} 등급(${next.rate}%)이 됩니다.` : "가장 높은 등급이에요."}</p>
      </div>
      <div><p>보유 포인트</p><b>${point(user.points)}</b><p>1P를 1원처럼 결제할 때 쓸 수 있어요.<br>누적 결제 금액 ${won(user.totalSpent)}</p></div>
    </div>
    <section class="mypage-sec">
      <h2>주문 내역</h2>
      ${orders.length ? orders.map((o) => `<details class="order-card">
        <summary>
          <strong>${esc(o.items[0].name)}${o.items.length > 1 ? ` 외 ${o.items.length - 1}건` : ""}</strong><strong>${won(o.payAmount)}</strong>
          <span class="muted">${dateText(o.createdAt)}, ${o.id}</span><span class="more">자세히</span>
        </summary>
        <div class="order-detail">${orderDetail(o)}</div>
      </details>`).join("") : emptyBox("아직 주문한 상품이 없어요.", "/products", "상품 보러 가기")}
    </section>
    <section class="mypage-sec">
      <h2>포인트 내역</h2>
      <ul class="point-log">${logs.map((l) => `<li><time class="muted">${dateText(l.createdAt)}</time><span>${esc(l.reason)}</span><span class="${l.amount > 0 ? "plus" : "minus"}">${l.amount > 0 ? "+" : ""}${point(l.amount)}</span></li>`).join("")}</ul>
    </section>`;
}

/* =========================================================
   7. 화면 이동 (주소의 # 뒤를 보고 알맞은 화면을 보여줍니다)
   ========================================================= */
function parseHash() {
  const raw = location.hash.startsWith("#/") ? location.hash.slice(2) : "";
  const [path, search = ""] = raw.split(/\?(.*)/s);
  const [view, id] = path.split("/");
  return { view: view || "home", id, query: new URLSearchParams(search) };
}

const VIEWS = {
  home:     { title: "크리스마스 소품", render: renderHome },
  products: { title: "상품 목록", render: ({ query }) => renderProducts(query) },
  product:  { title: "상품 상세", render: ({ id }) => { detailQty = 1; renderProduct(id); } },
  cart:     { title: "장바구니", render: renderCart },
  checkout: { title: "체험 결제", member: true, render: () => renderCheckout(true) },
  order:    { title: "주문 완료", member: true, render: ({ id }) => renderOrder(id) },
  mypage:   { title: "마이페이지", member: true, render: renderMypage },
  login:    { title: "로그인", guest: true, render: renderAuth },
  signup:   { title: "회원가입", guest: true, render: renderAuth }
};

function renderAuth({ view, query }) {
  const tail = query.get("next") ? "?next=" + encodeURIComponent(query.get("next")) : "";
  $("#toSignup").href = "#/signup" + tail;
  $("#toLogin").href = "#/login" + tail;
  showErrors($(view === "login" ? "#loginForm" : "#signupForm"), {});
}

let firstRoute = true;
let lastView = "";
function route() {
  if (location.hash && !location.hash.startsWith("#/")) {   // '본문으로 건너뛰기' 링크
    if (!firstRoute) return;
  }
  const info = parseHash();
  if (!VIEWS[info.view]) info.view = "home";
  const view = VIEWS[info.view];
  if (view.member && !currentUser()) { location.replace("#/login?next=" + encodeURIComponent(location.hash.slice(1))); return; }
  if (view.guest && currentUser()) { location.replace("#" + nextPath()); return; }

  document.querySelectorAll(".view").forEach((el) => { el.hidden = el.dataset.view !== info.view; });
  document.title = `${view.title} | 해피 크리스마스`;
  renderHeader();
  if (info.view !== "products") $("#searchInput").value = "";
  view.render(info);

  const cat = info.view === "products" ? info.query.get("cat") : info.view === "product" ? findProduct(info.id)?.category : "";
  $("#categoryNav").innerHTML = CATEGORIES.map((c) =>
    `<a href="#/products?cat=${encodeURIComponent(c)}" ${c === cat ? 'aria-current="page"' : ""}>${c}</a>`).join("");

  // 필터만 바꿀 때는 화면 위치를 그대로 두고, 다른 화면으로 갈 때만 맨 위로 올립니다.
  if (!firstRoute && !(info.view === "products" && lastView === "products")) {
    window.scrollTo(0, 0);
    const heading = $(`.view[data-view="${info.view}"] h1`);
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }
  info.view === "home" ? slider.start() : slider.stop();
  firstRoute = false;
  lastView = info.view;
}

/* =========================================================
   8. 누르기, 검색, 정렬
   ========================================================= */
// 목록 주소의 조건(cat, q, sort)을 바꿔서 이동합니다.
function changeList(changes) {
  const query = parseHash().view === "products" ? parseHash().query : new URLSearchParams();
  Object.entries(changes).forEach(([key, value]) => (value ? query.set(key, value) : query.delete(key)));
  const text = query.toString();
  go("/products" + (text ? "?" + text : ""));
}

$("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  changeList({ q: $("#searchInput").value.trim(), cat: "" });
});
$("#sortSelect").addEventListener("change", (event) => changeList({ sort: event.target.value === "basic" ? "" : event.target.value }));

$("#main").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (data.add) addToCart(Number(data.add), 1);
  if (data.detailAdd) addToCart(Number(data.detailAdd), detailQty);
  if (data.buy) go(`/checkout?buy=${data.buy}&qty=${detailQty}`);
  if ("cat" in data) {
    changeList({ cat: data.cat });
  }
  if ("checkout" in data) go("/checkout");
  if ("logout" in data) logout();
  if (data.qty) changeQty(Number(data.id), Number(data.qty));
  if (data.remove) {
    setCart(getCart().filter((i) => i.productId !== Number(data.remove)));
    renderCart();
    toast("상품을 삭제했어요.");
  }
});

function changeQty(id, step) {
  const inCart = parseHash().view === "cart";
  if (inCart) {
    const cart = getCart();
    const item = cart.find((i) => i.productId === id);
    const stock = stockOf(findProduct(id));
    item.qty = Math.max(1, Math.min(stock, Math.min(item.qty, stock) + step));
    setCart(cart);
    renderCart();
  } else {
    detailQty += step;
    renderProduct(id);
  }
  // 화면을 다시 그린 뒤에도 키보드 위치를 유지합니다.
  const area = inCart ? "#cartBody" : "#productDetail";
  const same = $(`${area} [data-id="${id}"][data-qty="${step}"]`);
  (same.disabled ? $(`${area} [data-id="${id}"][data-qty="${-step}"]`) : same).focus();
}

/* =========================================================
   9. 첫 화면 슬라이드 (사진 4장, 6초마다 교차)
   ========================================================= */
const slider = {
  index: 0,
  timer: null,
  paused: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  slides: [...document.querySelectorAll(".slide")],
  show(index) {
    this.index = (index + this.slides.length) % this.slides.length;
    this.slides.forEach((slide, i) => slide.classList.toggle("is-active", i === this.index));
    document.querySelectorAll("#heroTabs button").forEach((tab, i) =>
      i === this.index ? tab.setAttribute("aria-current", "true") : tab.removeAttribute("aria-current"));
  },
  start() {
    this.stop();
    $("#hero").classList.toggle("is-paused", this.paused);
    $("#heroPause").setAttribute("aria-label", this.paused ? "슬라이드 재생하기" : "슬라이드 멈추기");
    // 진행 막대를 처음부터 다시 채웁니다.
    $("#heroTabs [aria-current]")?.removeAttribute("aria-current");
    void $("#heroTabs").offsetWidth;
    this.show(this.index);
    if (!this.paused) this.timer = setInterval(() => this.show(this.index + 1), SLIDE_TIME);
  },
  stop() { clearInterval(this.timer); this.timer = null; }
};
$("#heroTabs").innerHTML = CATEGORIES.map((c) => `<button type="button">${c}</button>`).join("");
$("#heroTabs").addEventListener("click", (event) => {
  const index = [...event.currentTarget.children].indexOf(event.target.closest("button"));
  if (index >= 0) { slider.index = index; slider.start(); }
});
$("#heroPause").addEventListener("click", () => { slider.paused = !slider.paused; slider.start(); });

/* =========================================================
   10. 시작
   ========================================================= */
window.addEventListener("hashchange", route);
window.addEventListener("storage", renderHeader);   // 다른 탭에서 담은 수량도 맞춥니다.
route();

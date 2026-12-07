
const items = [
  {
    id: 1,
    name: "Cherry Theory",
    mood: "Bold",
    price: 145,
    tag: "THE ICON",
    desc: "A little attitude in every line.",
    tone: "rose-pen",
    finish: "CHERRY / 01"
  },
  {
    id: 2,
    name: "Olive Affair",
    mood: "Soft",
    price: 125,
    tag: "SOFT TOUCH",
    desc: "Quiet confidence, dressed in olive.",
    tone: "olive-pen",
    finish: "OLIVE / 02"
  },
  {
    id: 3,
    name: "Golden Hour",
    mood: "Classic",
    price: 165,
    tag: "LIMITED FEEL",
    desc: "A golden detail for bright ideas.",
    tone: "gold-pen",
    finish: "GOLD / 03"
  },
  {
    id: 4,
    name: "Lavender Haze",
    mood: "Soft",
    price: 115,
    tag: "THE DREAMER",
    desc: "For notes that turn into daydreams.",
    tone: "lilac-pen",
    finish: "LILAC / 04"
  },
  {
    id: 5,
    name: "After Dark",
    mood: "Bold",
    price: 179,
    tag: "STATEMENT",
    desc: "A strong silhouette. No quiet thoughts.",
    tone: "ink-pen",
    finish: "INK / 05"
  },
  {
    id: 6,
    name: "Blue Sunday",
    mood: "Classic",
    price: 99,
    tag: "EVERYDAY",
    desc: "Your favourite kind of everyday object.",
    tone: "blue-pen",
    finish: "BLUE / 06"
  }
];

let bag = [];

const $ = id => document.getElementById(id);

// DISPLAY PRODUCTS

function render(filter = "All") {

  const list = filter === "All"
    ? items
    : items.filter(x => x.mood === filter);

  $("products").innerHTML = list.map((p, i) => `
    <article class="product" style="animation-delay:${i * 65}ms">

      <div class="product-art">

        <span class="art-number">M / 0${p.id}</span>

        <span class="art-tag">${p.tag}</span>

        <span class="pen-render ${p.tone}"></span>

      </div>

      <div class="product-info">

        <div class="product-meta">
          <span>${p.mood.toUpperCase()} OBJECT</span>
          <span>${p.finish}</span>
        </div>

        <h3>${p.name}</h3>

        <p>${p.desc}</p>

        <div class="product-bottom">

          <span class="product-price">${p.price} DH</span>

          <button class="add" data-add="${p.id}">
            ADD TO BAG +
          </button>

        </div>

      </div>

    </article>
  `).join("");

  $("resultCount").textContent =
    `0${list.length} OBJECTS`;
}

// UPDATE SHOPPING BAG

function updateBag() {

  const count = bag.reduce((s, p) => s + p.qty, 0);

  const total = bag.reduce(
    (s, p) => s + p.price * p.qty,
    0
  );

  $("bagCount").textContent =
    String(count).padStart(2, "0");

  $("cartCountLabel").textContent =
    `(${String(count).padStart(2, "0")})`;

  $("cartTotal").textContent = `${total} DH`;

  $("cartLines").innerHTML = bag.length
    ? bag.map(p => `
      <div class="cart-line">

        <div class="cart-mini">
          <span class="pen-render ${p.tone}"></span>
        </div>

        <div>
          <h4>${p.name}</h4>
          <p>${p.qty} × ${p.price} DH</p>
        </div>

        <div>
          <strong>${p.qty * p.price} DH</strong>

          <button class="remove" data-remove="${p.id}">
            REMOVE
          </button>
        </div>

      </div>
    `).join("")
    : '<p class="empty">Nothing in here yet.<br>Let’s change that.</p>';
}

// NOTIFICATION

function toast(message) {

  $("toast").textContent = message;

  $("toast").classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    $("toast").classList.remove("show");
  }, 2200);
}

// OPEN BAG

function openBag() {

  $("cart").classList.add("open");

  $("shade").classList.add("open");

  $("cart").setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

// CLOSE BAG

function closeBag() {

  $("cart").classList.remove("open");

  $("shade").classList.remove("open");

  $("cart").setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

// ADD AND REMOVE PRODUCTS

document.addEventListener("click", e => {

  const add = e.target.closest("[data-add]");

  const remove = e.target.closest("[data-remove]");

  if (add) {

    const p = items.find(
      x => x.id === Number(add.dataset.add)
    );

    const old = bag.find(x => x.id === p.id);

    if (old) {
      old.qty++;
    } else {
      bag.push({...p, qty: 1});
    }

    updateBag();

    toast(`${p.name.toUpperCase()} — ADDED TO YOUR BAG`);
  }

  if (remove) {

    bag = bag.filter(
      x => x.id !== Number(remove.dataset.remove)
    );

    updateBag();
  }

});

// FILTER PRODUCTS

$("filters").addEventListener("click", e => {

  const b = e.target.closest("[data-filter]");

  if (!b) return;

  document.querySelectorAll(".filter").forEach(x => {
    x.classList.remove("active");
  });

  b.classList.add("active");

  render(b.dataset.filter);

});

// CART BUTTONS

$("openCart").addEventListener("click", openBag);

$("closeCart").addEventListener("click", closeBag);

$("shade").addEventListener("click", closeBag);

// ESCAPE KEY

document.addEventListener("keydown", e => {

  if (e.key === "Escape") {
    closeBag();
  }

});

// CHECKOUT

$("checkout").addEventListener("click", () => {

  if (bag.length) {
    toast("THANK YOU — CHECKOUT IS COMING SOON.");
  } else {
    toast("YOUR BAG IS EMPTY.");
  }

});

// MOBILE MENU

$("menuToggle").addEventListener("click", () => {

  $("nav").classList.toggle("open");

});

$("nav").querySelectorAll("a").forEach(a => {

  a.addEventListener("click", () => {
    $("nav").classList.remove("open");
  });

});

// START WEBSITE

render();

updateBag();

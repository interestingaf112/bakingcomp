const products = [
  {
    id: "signature-cupcake",
    name: "Signature Cupcake",
    price: 240,
    badge: "Signature",
    description: "Pink buttercream, chocolate sponge, glossy drizzle, and a premium cafe finish.",
    image: "assets/hero-cupcake.png"
  },
  {
    id: "thread-chicken",
    name: "Thread Chicken",
    price: 260,
    badge: "Must try",
    description: "A customer-favourite savoury bite, praised for bold flavour and cafe-style crunch.",
    image: "assets/hero-cupcake.png"
  },
  {
    id: "korean-cheese-bun",
    name: "Korean Cheese Bun",
    price: 240,
    badge: "Korean treat",
    description: "Soft bun, creamy cheese, and the sweet-savoury profile guests keep mentioning.",
    image: "assets/hero-cupcake.png"
  },
  {
    id: "cheesy-loaded-momo",
    name: "Cheesy Loaded Momo",
    price: 320,
    badge: "Fusion",
    description: "A loaded cafe snack for people who want something cheesy, hot, and shareable.",
    image: "assets/hero-cupcake.png"
  },
  {
    id: "umm-ali",
    name: "Umm Ali",
    price: 280,
    badge: "Dessert pick",
    description: "A warm Egyptian-style dessert that guests call delightful and worth trying again.",
    image: "assets/hero-cupcake.png"
  },
  {
    id: "dragon-fizz",
    name: "Dragon Fizz",
    price: 200,
    badge: "Fizz",
    description: "A bright, refreshing drink to pair with Korean buns, momo, and sweet pastries.",
    image: "assets/hero-cupcake.png"
  },
  {
    id: "brownie-loco-coco",
    name: "Brownie and Loco Coco",
    price: 300,
    badge: "Dessert duo",
    description: "A Tanur favourite for brownie lovers and anyone chasing a rich chocolate finish.",
    image: "assets/hero-cupcake.png"
  },
  {
    id: "lotus-cheesecake",
    name: "Lotus Cheesecake",
    price: 390,
    badge: "Premium slice",
    description: "Creamy, sweet, and made for the cafe's ₹200-400 dessert crowd.",
    image: "assets/hero-cupcake.png"
  }
];

const reviews = [
  {
    name: "Nidha Mansoor",
    meta: "Dine in · ₹200-400",
    text: "Service is excellent and the food is delicious. Affordable menu with no compromise in taste, quality, or presentation."
  },
  {
    name: "Shefeer",
    meta: "Local Guide",
    text: "The fusion dishes are so good that you find a reason to stop for a quick bite whenever you pass through."
  },
  {
    name: "Shibinmohan Kv",
    meta: "Local Guide",
    text: "Butter Ben, Korean Bun, dark chocolate cake, Thread Chicken, and caramel Korean bun were fresh, flavorful, and delicious."
  },
  {
    name: "Jaseem Ahamed",
    meta: "Local Guide",
    text: "Yummy varieties of buns, Korean treats, fresh cakes, savouries, and mouth-watering chicken dishes."
  },
  {
    name: "Mohamed Jihin",
    meta: "Local Guide",
    text: "Best place in Tanur for desserts. Must try: Brownie and Loco Coco."
  },
  {
    name: "Umayya Rinsi",
    meta: "Dine in",
    text: "Best and must-visit cafe. Thread Chicken, chicken loaded wedges, and Lotus Cheesecake are must tries."
  }
];

const cartKey = "the-baking-company-cart";
const rupee = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey) || "{}");
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  renderCartCount();
  animateCartCount();
}

function addToCart(id) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
  toast(`${findProduct(id).name} added`);
}

function updateQuantity(id, change) {
  const cart = getCart();
  const next = (cart[id] || 0) + change;
  if (next <= 0) {
    delete cart[id];
  } else {
    cart[id] = next;
  }
  saveCart(cart);
  renderCheckout();
}

function findProduct(id) {
  return products.find((product) => product.id === id);
}

function cartItems() {
  const cart = getCart();
  return Object.entries(cart)
    .map(([id, qty]) => ({ ...findProduct(id), qty }))
    .filter((item) => item.id);
}

function cartTotal() {
  return cartItems().reduce((total, item) => total + item.price * item.qty, 0);
}

function renderCartCount() {
  const count = cartItems().reduce((total, item) => total + item.qty, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = count;
  });
}

function productCard(product) {
  return `
    <article class="product-card">
      <div>
        <div class="product-media">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <p class="eyebrow">${product.badge}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
      </div>
      <div class="product-foot">
        <span class="price">${rupee.format(product.price)}</span>
        <button class="mini-btn" type="button" data-add-to-cart="${product.id}">Add</button>
      </div>
    </article>
  `;
}

function renderProducts() {
  const grid = document.querySelector("[data-product-grid]");
  if (grid) {
    grid.innerHTML = products.map(productCard).join("");
  }

  const featured = document.querySelector("[data-featured-products]");
  if (featured) {
    featured.innerHTML = products.slice(0, 3).map(productCard).join("");
  }
}

function renderReviews() {
  const grid = document.querySelector("[data-review-grid]");
  if (!grid) return;

  grid.innerHTML = reviews.map((review) => `
    <article class="review-card">
      <div>
        <strong>${review.name}</strong>
        <span>${review.meta}</span>
      </div>
      <p>${review.text}</p>
    </article>
  `).join("");
}

function renderCheckout() {
  const list = document.querySelector("[data-cart-list]");
  const totals = document.querySelector("[data-cart-totals]");
  if (!list || !totals) return;

  const items = cartItems();
  if (!items.length) {
    list.innerHTML = `
      <div class="cart-item">
        <img src="assets/hero-cupcake.png" alt="">
        <div>
          <h3>Your order is empty</h3>
          <p>Add cafe treats from the products page before checkout.</p>
          <a class="secondary-link" href="products.html">Browse products</a>
        </div>
      </div>
    `;
    totals.innerHTML = `<div><span>Total</span><strong>${rupee.format(0)}</strong></div>`;
    return;
  }

  list.innerHTML = items.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>${rupee.format(item.price)} each</p>
        <button class="remove-btn" type="button" data-remove="${item.id}">Remove</button>
      </div>
      <div class="qty-control" aria-label="Quantity for ${item.name}">
        <button class="qty-btn" type="button" data-qty="${item.id}" data-change="-1">−</button>
        <strong>${item.qty}</strong>
        <button class="qty-btn" type="button" data-qty="${item.id}" data-change="1">+</button>
      </div>
    </article>
  `).join("");

  const subtotal = cartTotal();
  const delivery = subtotal >= 600 || subtotal === 0 ? 0 : 49;
  const total = subtotal + delivery;
  totals.innerHTML = `
    <div><span>Subtotal</span><span>${rupee.format(subtotal)}</span></div>
    <div><span>Delivery</span><span>${delivery ? rupee.format(delivery) : "Free"}</span></div>
    <div><strong>Total</strong><strong>${rupee.format(total)}</strong></div>
  `;
}

function setupCheckout() {
  const form = document.querySelector("[data-checkout-form]");
  if (!form) return;

  const upiField = document.querySelector("[data-upi-field]");
  const status = document.querySelector("[data-api-status]");

  form.addEventListener("change", (event) => {
    if (event.target.name === "payment") {
      upiField.style.display = event.target.value === "upi" ? "grid" : "none";
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!cartItems().length) {
      status.textContent = "Add at least one cafe treat before placing an order.";
      return;
    }

    status.textContent = "Contacting The Baking Company dummy API...";
    form.querySelector("button[type='submit']").disabled = true;
    const response = await dummyCheckoutApi(new FormData(form));
    status.textContent = `Order ${response.orderId} confirmed by ${response.paymentLabel}.`;
    localStorage.removeItem(cartKey);
    renderCartCount();
    renderCheckout();
    form.reset();
    upiField.style.display = "grid";
    form.querySelector("button[type='submit']").disabled = false;
  });
}

function dummyCheckoutApi(formData) {
  const payment = formData.get("payment");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        orderId: `TBC-${Math.floor(10000 + Math.random() * 89999)}`,
        paymentLabel: payment === "upi" ? "dummy UPI" : "cash on delivery"
      });
    }, 850);
  });
}

function setupInteractions() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    const qtyButton = event.target.closest("[data-qty]");
    const removeButton = event.target.closest("[data-remove]");
    const navToggle = event.target.closest(".nav-toggle");

    if (addButton) addToCart(addButton.dataset.addToCart);
    if (qtyButton) updateQuantity(qtyButton.dataset.qty, Number(qtyButton.dataset.change));
    if (removeButton) updateQuantity(removeButton.dataset.remove, -999);
    if (navToggle) document.querySelector("[data-nav]").classList.toggle("is-open");
  });

  setupHomeScroll();
  setupScrollReveal();
}

function animateCartCount() {
  document.querySelectorAll(".cart-pill").forEach((pill) => {
    pill.classList.remove("is-bumped");
    void pill.offsetWidth;
    pill.classList.add("is-bumped");
    window.setTimeout(() => pill.classList.remove("is-bumped"), 460);
  });
}

function setupScrollReveal() {
  const revealItems = document.querySelectorAll(".home-band, .product-card, .review-card, .values-grid article, .checkout-card, .cart-item");
  if (!revealItems.length) return;

  const revealVisibleItems = () => {
    revealItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.86 && rect.bottom > window.innerHeight * 0.06) {
        item.classList.add("is-visible");
      }
    });
  };

  revealItems.forEach((item, index) => {
    item.classList.add("reveal-on-scroll");
    item.style.transitionDelay = `${Math.min(index % 6, 5) * 60}ms`;
  });

  revealVisibleItems();
  window.addEventListener("scroll", revealVisibleItems, { passive: true });
  window.addEventListener("resize", revealVisibleItems);

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

  revealItems.forEach((item) => observer.observe(item));
}

function setupHomeScroll() {
  const cupcake = document.querySelector(".hero-cupcake");
  const hero = document.querySelector(".hero-panel");
  const finalSection = document.querySelector(".visit-band");
  if (!document.body.classList.contains("home-page") || !cupcake || !hero || !finalSection) return;

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  if (!window.location.hash) {
    const originalScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = originalScrollBehavior;
  }

  let start = null;
  let ticking = false;
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const ease = (value) => 1 - Math.pow(1 - value, 3);
  const mix = (from, to, amount) => from + (to - from) * amount;

  const measureStart = () => {
    cupcake.classList.remove("is-traveling");
    cupcake.style.removeProperty("--traveler-top");
    cupcake.style.removeProperty("--traveler-left");
    cupcake.style.removeProperty("--traveler-width");
    cupcake.style.removeProperty("--traveler-rotate");
    cupcake.style.removeProperty("--traveler-opacity");
    const heroRect = hero.getBoundingClientRect();
    const rect = cupcake.getBoundingClientRect();
    start = {
      top: rect.top - heroRect.top,
      left: rect.left,
      width: rect.width
    };
  };

  const update = () => {
    if (!start) measureStart();

    const scrollTop = window.scrollY;
    const travelStart = Math.min(80, hero.offsetHeight * 0.12);
    const travelEnd = Math.max(finalSection.offsetTop - window.innerHeight * 0.18, travelStart + 1);

    if (scrollTop <= travelStart) {
      cupcake.classList.remove("is-traveling");
      cupcake.style.removeProperty("--traveler-top");
      cupcake.style.removeProperty("--traveler-left");
      cupcake.style.removeProperty("--traveler-width");
      cupcake.style.removeProperty("--traveler-rotate");
      cupcake.style.removeProperty("--traveler-opacity");
      return;
    }

    const rawProgress = clamp((scrollTop - travelStart) / (travelEnd - travelStart), 0, 1);
    const sideProgress = ease(clamp((scrollTop - travelStart) / (window.innerHeight * 0.72), 0, 1));
    const returnProgress = ease(clamp((rawProgress - 0.72) / 0.28, 0, 1));
    const mobile = window.innerWidth <= 900;
    const endWidth = mobile ? Math.min(140, window.innerWidth * 0.32) : Math.min(220, window.innerWidth * 0.17);
    const endLeft = mobile ? window.innerWidth - endWidth * 0.24 : window.innerWidth - endWidth * 0.55;
    const endTop = mobile ? 94 : 118;
    const returnWidth = mobile ? Math.min(176, window.innerWidth * 0.46) : Math.min(300, window.innerWidth * 0.24);
    const returnLeft = mobile ? window.innerWidth - returnWidth - 18 : window.innerWidth - returnWidth - 92;
    const returnTop = mobile ? 150 : 166;
    const startTop = start.top - travelStart;
    const laneTop = mix(startTop, endTop, sideProgress);
    const laneLeft = mix(start.left, endLeft, sideProgress);
    const laneWidth = mix(start.width, endWidth, sideProgress);
    const nextTop = mix(laneTop, returnTop, returnProgress);
    const nextLeft = mix(laneLeft, returnLeft, returnProgress);
    const nextWidth = mix(laneWidth, returnWidth, returnProgress);
    const nextRotate = mix(mix(-4, 9, sideProgress), -5, returnProgress);

    cupcake.classList.add("is-traveling");
    cupcake.style.setProperty("--traveler-top", `${nextTop}px`);
    cupcake.style.setProperty("--traveler-left", `${nextLeft}px`);
    cupcake.style.setProperty("--traveler-width", `${nextWidth}px`);
    cupcake.style.setProperty("--traveler-rotate", `${nextRotate}deg`);
    cupcake.style.setProperty("--traveler-opacity", "1");
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  };

  measureStart();
  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", () => {
    start = null;
    window.requestAnimationFrame(() => {
      measureStart();
      update();
    });
  });
}

function toast(message) {
  const note = document.createElement("div");
  note.textContent = message;
  Object.assign(note.style, {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    zIndex: 50,
    padding: "12px 16px",
    borderRadius: "999px",
    color: "#3519a5",
    background: "#ffa0ea",
    fontWeight: 900,
    boxShadow: "0 18px 40px rgba(40, 0, 0, 0.24)"
  });
  document.body.appendChild(note);
  window.setTimeout(() => note.remove(), 1400);
}

renderProducts();
renderReviews();
renderCartCount();
renderCheckout();
setupCheckout();
setupInteractions();

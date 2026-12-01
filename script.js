const products = [
  {
    id: 1,
    name: "Sunday Ceramic Mug",
    description: "A hand-finished stoneware mug for slow sips and even slower mornings. Each one is a little different, just like your favorite Sunday.",
    shortDescription: "Hand-finished stoneware for your slow mornings.",
    price: 599,
    category: "Home Appliances",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
    tag: "A LITTLE FAVORITE"
  },
  {
    id: 2,
    name: "Everyday Tote",
    description: "Your grab-and-go companion, made from sturdy natural cotton canvas. Roomy enough for the market, the beach, and everything your day dreams up.",
    shortDescription: "A roomy, sturdy tote for wherever the day goes.",
    price: 849,
    category: "Fashion",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    tag: "BESTSELLER"
  },
  {
    id: 3,
    name: "Soft Glow Table Lamp",
    description: "A sculptural little lamp that fills your favorite corner with a soft, welcoming glow. Designed for cozy nights, good books, and staying in.",
    shortDescription: "A warm glow for your most-loved little corner.",
    price: 1899,
    category: "Home Appliances",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    tag: "GOOD LIGHT"
  },
  {
    id: 4,
    name: "Cloud Knit Cardigan",
    description: "A just-right layer in a touchably soft knit. Relaxed enough for a lazy day in, lovely enough to take along on a little adventure out.",
    shortDescription: "A soft, easy layer made for all-day comfort.",
    price: 2499,
    category: "Fashion",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
    tag: "NEW & LOVELY"
  },
  {
    id: 5,
    name: "Pocket Film Camera",
    description: "A simple point-and-shoot camera for the moments that deserve a little more than your camera roll. Bring it everywhere. See what you find.",
    shortDescription: "Catch the in-between moments on film.",
    price: 3299,
    category: "Electronics",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    tag: "WORTH A LOOK"
  },
  {
    id: 6,
    name: "Daisy Stud Earrings",
    description: "A tiny floral detail with a lovely little shine. Light enough to forget you're wearing them, special enough to make an ordinary outfit feel like yours.",
    shortDescription: "A little glimmer for every day.",
    price: 699,
    category: "Accessories",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    tag: "LITTLE SPARKLE"
  },
  {
    id: 7,
    name: "Weekend Slip-ons",
    description: "Easy-on, all-day-comfy sneakers with a clean canvas finish. The kind of shoes you reach for on a quick coffee run and keep on all day.",
    shortDescription: "Your everyday, everywhere canvas sneakers.",
    price: 1799,
    category: "Footwear",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    tag: "EASY DAYS"
  },
  {
    id: 8,
    name: "Little Bluetooth Speaker",
    description: "Big, lovely sound in a just-right little package. Pair it with a favorite playlist and let the kitchen dance party begin.",
    shortDescription: "Little speaker, big main-character energy.",
    price: 2199,
    category: "Electronics",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    tag: "GOOD VIBRATIONS"
  },
  {
    id: 9,
    name: "Sunday Market Basket",
    description: "Handwoven with a sturdy rounded handle, this basket is ready for market mornings, picnic afternoons, and keeping little things in their place.",
    shortDescription: "Handwoven for market mornings and more.",
    price: 1299,
    category: "Accessories",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80",
    tag: "MADE TO WANDER"
  },
  {
    id: 10,
    name: "Everyday Analog Watch",
    description: "A timeless face, a soft strap, and the perfect little reminder that the best moments aren't in a hurry. Made to wear from morning to midnight.",
    shortDescription: "A timeless little something for your wrist.",
    price: 2799,
    category: "Accessories",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    tag: "TIMELESS THING"
  },
  {
    id: 11,
    name: "Striped Linen Shirt",
    description: "Breathable linen, an easy fit, and stripes that go with just about everything. Wear it open over a tee or buttoned up for wherever you're headed.",
    shortDescription: "An easy-breezy shirt you'll wear on repeat.",
    price: 1599,
    category: "Fashion",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
    tag: "FEELS LIKE SUMMER"
  },
  {
    id: 12,
    name: "Weekend Running Shoes",
    description: "Light, cushioned, and ready for the long way home. These everyday runners are made for a little fresh air, a little movement, and wherever the path takes you.",
    shortDescription: "Light, comfy sneakers for your daily little loops.",
    price: 2999,
    category: "Footwear",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    tag: "GET OUT THERE"
  }
];

const STORAGE_KEY = "nook-and-nest-cart";
const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_CHARGE = 50;

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const categoryList = document.querySelector("#category-list");
const resultsCount = document.querySelector("#results-count");
const emptyResults = document.querySelector("#empty-results");
const cartDrawer = document.querySelector("#cart-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const cartItems = document.querySelector("#cart-items");
const emptyCart = document.querySelector("#empty-cart");
const cartSummary = document.querySelector("#cart-summary");
const productDialog = document.querySelector("#product-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
const toast = document.querySelector("#toast");
const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

let activeCategory = "All Products";
let cart = loadCart();
let toastTimeout;

function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

function loadCart() {
  try {
    const savedCart = localStorage.getItem(STORAGE_KEY);
    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) return [];

    return parsedCart.reduce((validItems, item) => {
      const productExists = products.some((product) => product.id === item.id);
      if (productExists && Number.isSafeInteger(item.quantity) && item.quantity > 0) {
        const existingItem = validItems.find((cartItem) => cartItem.id === item.id);
        if (existingItem) {
          existingItem.quantity += item.quantity;
        } else {
          validItems.push({ id: item.id, quantity: item.quantity });
        }
      }
      return validItems;
    }, []);
  } catch (error) {
    console.error("Could not read the saved shopping bag.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the shopping bag.", error);
    showToast("Your bag couldn't be saved on this device.");
  }
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All Products" || product.category === activeCategory;
    const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase();
    return matchesCategory && searchableText.includes(searchTerm);
  });

  if (sortSelect.value === "price-low") {
    visibleProducts = [...visibleProducts].sort((first, second) => first.price - second.price);
  } else if (sortSelect.value === "price-high") {
    visibleProducts = [...visibleProducts].sort((first, second) => second.price - first.price);
  }

  resultsCount.textContent = `Showing ${visibleProducts.length} of ${products.length} ${products.length === 1 ? "product" : "products"}`;
  emptyResults.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;
  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</button>
      </div>
      <div class="product-info">
        <div class="product-title-row">
          <h3 class="product-name">${product.name}</h3>
          <span class="product-price">${formatCurrency(product.price)}</span>
        </div>
        <p class="product-description">${product.shortDescription}</p>
        <div class="product-meta">
          <span class="product-rating"><span aria-hidden="true">★</span>${product.rating.toFixed(1)}</span>
          <button class="view-details" type="button" data-details="${product.id}">A closer look ↗</button>
        </div>
      </div>
    </article>
  `).join("");
}

function getCartDetails() {
  return cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return product ? { ...product, quantity: item.quantity, lineTotal: product.price * item.quantity } : null;
  }).filter(Boolean);
}

function getCartTotals() {
  const subtotal = getCartDetails().reduce((total, item) => total + item.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  return { subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
  const details = getCartDetails();
  const totalQuantity = details.reduce((total, item) => total + item.quantity, 0);
  const { subtotal, shipping, total } = getCartTotals();

  document.querySelector("#cart-count").textContent = totalQuantity;
  document.querySelector("#cart-trigger").setAttribute("aria-label", `Open shopping bag, ${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`);
  document.querySelector("#drawer-item-count").textContent = `(${totalQuantity})`;
  document.querySelector("#cart-subtotal").textContent = formatCurrency(subtotal);
  document.querySelector("#cart-shipping").textContent = shipping === 0 && subtotal > 0 ? "On us!" : formatCurrency(shipping);
  document.querySelector("#cart-total").textContent = formatCurrency(total);

  cartItems.innerHTML = details.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="cart-item-info">
        <div>
          <span class="cart-item-category">${item.category}</span>
          <h3 class="cart-item-name">${item.name}</h3>
          <span class="cart-item-price">${formatCurrency(item.price)}</span>
        </div>
        <div class="quantity-control" aria-label="Quantity for ${item.name}">
          <button type="button" data-quantity="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-quantity="${item.id}" data-change="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item-end">
        <strong class="cart-item-total">${formatCurrency(item.lineTotal)}</strong>
        <button class="remove-item" type="button" data-remove="${item.id}">Remove</button>
      </div>
    </article>
  `).join("");

  emptyCart.classList.toggle("visible", details.length === 0);
  cartSummary.classList.toggle("hidden", details.length === 0);
  if (subtotal === 0) {
    document.querySelector("#shipping-progress").textContent = "A little more makes shipping our treat.";
  } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    document.querySelector("#shipping-progress").innerHTML = "<strong>Lovely! Shipping is on us.</strong>";
  } else {
    document.querySelector("#shipping-progress").innerHTML = `You're ${formatCurrency(FREE_SHIPPING_THRESHOLD - subtotal)} away from <strong>free shipping</strong>.`;
  }
}

function addToCart(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} is in your bag ♡`);
}

function changeQuantity(productId, amount) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity < 1) {
    item.quantity = 1;
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function openCart() {
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  document.querySelector("#close-drawer").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

function openProductDetails(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;

  document.querySelector("#product-detail-content").innerHTML = `
    <div class="detail-layout">
      <img class="detail-image" src="${product.image}" alt="${product.name}">
      <div class="detail-copy">
        <span class="detail-category">${product.category}</span>
        <h2 id="detail-name">${product.name}</h2>
        <div class="detail-rating"><span aria-hidden="true">★</span>${product.rating.toFixed(1)} <span aria-hidden="true">·</span> A customer favorite</div>
        <p class="detail-description">${product.description}</p>
        <p class="detail-price">${formatCurrency(product.price)}</p>
        <div class="detail-actions">
          <button class="button button-dark" type="button" data-add="${product.id}">Add to bag <span aria-hidden="true">→</span></button>
          <button class="back-products" type="button" data-close-dialog>← Back to the finds</button>
        </div>
      </div>
    </div>
  `;
  productDialog.showModal();
}

function openCheckout() {
  if (cart.length === 0) return;

  const details = getCartDetails();
  const { subtotal, shipping, total } = getCartTotals();
  document.querySelector("#checkout-content").innerHTML = `
    <span class="checkout-symbol" aria-hidden="true">✳</span>
    <span class="eyebrow">A LITTLE CHECK BEFORE YOU GO</span>
    <h2 id="checkout-title">Your lovely little order</h2>
    <p>Take a peek at your finds. This is a demo checkout — no payment will be taken.</p>
    <div class="checkout-items">
      ${details.map((item) => `<div class="checkout-item"><span>${item.name} × ${item.quantity}</span><strong>${formatCurrency(item.lineTotal)}</strong></div>`).join("")}
    </div>
    <div class="checkout-totals">
      <div class="summary-row"><span>Subtotal</span><strong>${formatCurrency(subtotal)}</strong></div>
      <div class="summary-row"><span>Shipping</span><strong>${shipping === 0 && subtotal > 0 ? "On us!" : formatCurrency(shipping)}</strong></div>
      <div class="summary-row total-row"><span>Total</span><strong>${formatCurrency(total)}</strong></div>
    </div>
    <button class="button button-dark checkout-confirm" id="confirm-order" type="button">Place my pretend order <span aria-hidden="true">→</span></button>
    <button class="checkout-cancel" type="button" data-close-dialog>I'll keep browsing</button>
  `;
  checkoutDialog.showModal();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  categoryList.querySelectorAll(".category-chip").forEach((chip) => {
    const isActive = chip === button;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const detailsButton = event.target.closest("[data-details]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (detailsButton) openProductDetails(Number(detailsButton.dataset.details));
});

document.querySelector("#product-detail-content").addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addToCart(Number(addButton.dataset.add));
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(Number(quantityButton.dataset.quantity), Number(quantityButton.dataset.change));
  if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
});

document.querySelector("#cart-trigger").addEventListener("click", openCart);
document.querySelector("#close-drawer").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", closeCart);
document.querySelector("#clear-cart").addEventListener("click", () => {
  clearCart();
  showToast("Your bag is all cleared out.");
});
document.querySelector("#checkout-button").addEventListener("click", openCheckout);
document.querySelector("#clear-filters").addEventListener("click", () => {
  activeCategory = "All Products";
  searchInput.value = "";
  sortSelect.value = "featured";
  categoryList.querySelectorAll(".category-chip").forEach((chip) => {
    const isActive = chip.dataset.category === activeCategory;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
});

document.body.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-dialog]")) {
    const dialog = event.target.closest("dialog");
    if (dialog?.open) dialog.close();
  }
  if (event.target.closest("#confirm-order")) {
    checkoutDialog.close();
    clearCart();
    closeCart();
    showToast("Order confirmed! Thanks for making our day ♡");
  }
});

[productDialog, checkoutDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

renderProducts();
renderCart();

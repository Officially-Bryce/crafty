/* =========================================================
   CRAFTY VBEAR WEBSITE CONTENT
   Edit the business email and the product list below.
   ========================================================= */

// 1) Replace this with the email address that should receive orders.
const BUSINESS_EMAIL = "soft.threads.business@gmail.com";

// 2) Edit, remove, duplicate, or add products here.
// image: Place your photo inside assets/images, then write its path.
// Example: image: "assets/images/pink-tulip-bag.jpg"
const products = [
  {
    category: "bags",
    name: "Cozy Mini Tote",
    price: "₱000",
    image: "assets/images/bags.svg",
    badge: "Bags",
    description: "A soft everyday crochet tote with a simple, charming shape."
  },
  {
    category: "bags",
    name: "Tulip Shoulder Bag",
    price: "₱000",
    image: "assets/images/bags.svg",
    badge: "Bags",
    description: "A customizable shoulder bag featuring delicate floral details."
  },
  {
    category: "accessories",
    name: "Crochet Keychain",
    price: "₱000",
    image: "assets/images/accessories.svg",
    badge: "Accessories",
    description: "A cute handmade charm for keys, pouches, or favorite bags."
  },
  {
    category: "accessories",
    name: "Scrunchie Set",
    price: "₱000",
    image: "assets/images/accessories.svg",
    badge: "Accessories",
    description: "Soft crochet scrunchies available in your favorite color palette."
  },
  {
    category: "hats",
    name: "Classic Bucket Hat",
    price: "₱000",
    image: "assets/images/hats.svg",
    badge: "Hats",
    description: "A cozy, trendy crochet hat made in custom colors and sizes."
  },
  {
    category: "hats",
    name: "Bear Ear Beanie",
    price: "₱000",
    image: "assets/images/hats.svg",
    badge: "Hats",
    description: "A playful beanie with adorable ears and a warm handmade finish."
  },
  {
    category: "clothes",
    name: "Crochet Summer Top",
    price: "₱000",
    image: "assets/images/clothes.svg",
    badge: "Clothes",
    description: "A made-to-measure crochet top designed to match your style."
  },
  {
    category: "clothes",
    name: "Soft Cropped Cardigan",
    price: "₱000",
    image: "assets/images/clothes.svg",
    badge: "Clothes",
    description: "A cozy statement layer handcrafted with your preferred yarn colors."
  },
  {
    category: "flowers",
    name: "Forever Tulip Bouquet",
    price: "₱000",
    image: "assets/images/flowers.svg",
    badge: "Flowers",
    description: "A sweet bouquet of crochet tulips that stays beautiful for years."
  },
  {
    category: "flowers",
    name: "Mini Daisy Pot",
    price: "₱000",
    image: "assets/images/flowers.svg",
    badge: "Flowers",
    description: "A cheerful handmade flower piece for desks, shelves, and gifts."
  }
];

const grid = document.getElementById("productGrid");
const tabs = document.querySelectorAll(".category-tab");

function renderProducts(filter = "all") {
  const visibleProducts = filter === "all"
    ? products
    : products.filter(product => product.category === filter);

  grid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge">${product.badge}</span>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <h3 class="product-title">${product.name}</h3>
          <span class="product-price">${product.price}</span>
        </div>
        <p class="product-description">${product.description}</p>
        <a class="product-order" href="#order" data-product="${product.name}" data-category="${product.badge}">Order this piece</a>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".product-order").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelector('[name="product"]').value = link.dataset.product;
      document.querySelector('[name="category"]').value = link.dataset.category;
    });
  });
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(button => button.classList.remove("active"));
    tab.classList.add("active");
    renderProducts(tab.dataset.filter);
  });
});

renderProducts();

const orderForm = document.getElementById("orderForm");
const formStatus = document.getElementById("formStatus");

orderForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(orderForm);

  if (BUSINESS_EMAIL === "soft.threads.business@gmail.com") {
    formStatus.textContent = "Please replace the sample business email in script.js before accepting orders.";
    return;
  }

  const subject = encodeURIComponent(`Crafty Vbear Order Request – ${data.get("product")}`);
  const body = encodeURIComponent(
`Hello Crafty Vbear!

I would like to request an order.

CUSTOMER DETAILS
Name: ${data.get("name")}
Email: ${data.get("email")}
Contact Number: ${data.get("phone") || "Not provided"}

ORDER DETAILS
Category: ${data.get("category")}
Product / Design: ${data.get("product")}
Quantity: ${data.get("quantity")}
Preferred Colors: ${data.get("colors") || "Not specified"}
Size / Measurements: ${data.get("size") || "Not specified"}
Target Date: ${data.get("date") || "Not specified"}

Additional Details:
${data.get("details") || "None"}

Please send me the estimated price, availability, and production timeline. Thank you!`
  );

  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  formStatus.textContent = "Your email app should open with the order details prepared.";
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

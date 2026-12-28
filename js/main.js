// Simple drawings for products that have no photo yet
const logo = (x, y, w) => `<image href="images/logo/logo.webp" x="${x}" y="${y}" width="${w}" height="${w * .84}"/>`;
const drawings = {
  "Bottle": `<rect x="78" y="10" width="44" height="30" rx="6" fill="#667447"/><rect x="62" y="36" width="76" height="154" rx="22" fill="#fffaf0" stroke="#D8A83D" stroke-width="2"/>${logo(72,85,56)}`,
  "ID card": `<path d="M60 0L100 55L140 0" fill="none" stroke="#A83F24" stroke-width="10"/><rect x="45" y="52" width="110" height="140" rx="10" fill="#fffaf0" stroke="#667447" stroke-width="3"/>${logo(58,70,84)}`,
  "Stickers": `<circle cx="72" cy="75" r="55" fill="#fffaf0" stroke="#D87532" stroke-width="5"/>${logo(32,42,80)}<rect x="82" y="105" width="100" height="85" rx="20" fill="#fffaf0" stroke="#667447" stroke-width="5"/>${logo(95,113,76)}`
};

// Builds the product cards and moves them with the arrows
const track = document.getElementById("track");

function picture(name, file) {
  if (file) return `<img src="images/products/${file}" alt="Sita ${name}">`;
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Sita ${name}">${drawings[name] || logo(30, 40, 140)}</svg>`;
}

track.innerHTML = PRODUCTS.map(([name, file]) =>
  `<div class="card"><div class="pic">${picture(name, file)}</div><h3>${name}</h3></div>`
).join("");

document.querySelectorAll("[data-d]").forEach(button => {
  button.onclick = () => track.scrollBy({ left: button.dataset.d * 280, behavior: "smooth" });
});
// Connects the Call, Email and WhatsApp buttons
function connect(id, value, href) {
  const button = document.getElementById(id);
  if (value) {
    button.href = href;
    return;
  }
  button.href = "#contact";
  button.onclick = () => document.getElementById("info").textContent = "This contact detail will be added soon.";
}

const text = encodeURIComponent(MESSAGE);
connect("call", PHONE, `tel:${PHONE}`);
connect("mail", EMAIL, `mailto:${EMAIL}?subject=Quotation%20request&body=${text}`);
connect("wa", WHATSAPP, `https://wa.me/${WHATSAPP}?text=${text}`);
connect("insta", INSTAGRAM, INSTAGRAM);
connect("fb", FACEBOOK, FACEBOOK);

// Changes the top picture with a soft fade
let current = 0;
const heroImage = document.getElementById("hero-img");

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    heroImage.classList.add("fade");
    setTimeout(() => {
      current = (current + 1) % TOP_IMAGES.length;
      heroImage.onload = () => heroImage.classList.remove("fade");
      heroImage.src = `images/products/${TOP_IMAGES[current]}`;
    }, 400);
  }, 4000);
}
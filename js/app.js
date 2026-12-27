import { STORE, DELIVERY, PRODUCTS } from "./config.js";
import * as C from "./cart.js";

const $ = (sel) => document.querySelector(sel);
const KEY = "storefront-cart";

function load() {
  try {
    return C.cleanCart(JSON.parse(localStorage.getItem(KEY)), PRODUCTS);
  } catch {
    return {};
  }
}

let cart = load();
const filters = { query: "", category: "All", sort: "featured" };

// Builds elements with textContent, so product text is never parsed as HTML.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function update(next) {
  cart = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(cart));
  } catch {
    // Storage can be blocked; the cart still works for this visit.
  }
  renderCart();
}

function renderProducts() {
  const list = C.filterProducts(PRODUCTS, filters);
  $("#empty").hidden = list.length > 0;
  $("#products").replaceChildren(
    ...list.map((p) =>
      el("article", { className: "card" },
        el("div", { className: "icon", ariaHidden: "true" }, p.icon),
        el("h2", {}, p.name),
        el("p", {}, p.description),
        el("strong", {}, C.formatNaira(p.price)),
        el("button", {
          className: "primary",
          ariaLabel: `Add ${p.name} to cart`,
          onclick: () => {
            update(C.addItem(cart, p.id));
            toast(`${p.name} added`);
          },
        }, "Add to cart"),
      ),
    ),
  );
}

function renderCategories() {
  const names = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
  $("#categories").replaceChildren(
    ...names.map((name) =>
      el("button", {
        className: "chip",
        ariaPressed: String(filters.category === name),
        onclick: () => {
          filters.category = name;
          renderCategories();
          renderProducts();
        },
      }, name),
    ),
  );
}

const delivery = () => DELIVERY.find((d) => d.id === $("#delivery").value);

function qtyButton(label, text, id, qty) {
  return el("button", {
    ariaLabel: label,
    onclick: () => update(C.setQty(cart, id, qty)),
  }, text);
}

function renderCart() {
  const lines = C.cartLines(cart, PRODUCTS);
  const sub = C.subtotal(lines);
  $("#count").textContent = C.itemCount(cart);
  $("#cart-empty").hidden = lines.length > 0;
  $("#checkout").hidden = lines.length === 0;
  $("#lines").replaceChildren(
    ...lines.map((l) =>
      el("li", {},
        el("div", {}, el("strong", {}, l.name), el("span", {}, C.formatNaira(l.total))),
        el("div", { className: "qty" },
          qtyButton(`Remove one ${l.name}`, "−", l.id, l.qty - 1),
          el("span", {}, String(l.qty)),
          qtyButton(`Add one ${l.name}`, "+", l.id, l.qty + 1),
        ),
      ),
    ),
  );
  const { fee } = delivery();
  $("#subtotal").textContent = C.formatNaira(sub);
  $("#fee").textContent = C.formatNaira(fee);
  $("#total").textContent = C.formatNaira(sub + fee);
}

let toastTimer;
function toast(text) {
  const t = $("#toast");
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1500);
}

document.title = STORE.name;
$("#store-name").textContent = STORE.name;
$("#tagline").textContent = STORE.tagline;
$("#delivery").replaceChildren(
  ...DELIVERY.map((d) => new Option(`${d.label} (${C.formatNaira(d.fee)})`, d.id)),
);

$("#search").addEventListener("input", (e) => {
  filters.query = e.target.value;
  renderProducts();
});
$("#sort").addEventListener("change", (e) => {
  filters.sort = e.target.value;
  renderProducts();
});
$("#open-cart").addEventListener("click", () => $("#cart").showModal());
$("#close-cart").addEventListener("click", () => $("#cart").close());
$("#delivery").addEventListener("change", () => {
  const pickup = delivery().id === "pickup";
  $("#address-field").hidden = pickup;
  $("#address").required = !pickup;
  renderCart();
});

$("#checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  const customer = Object.fromEntries(
    [...new FormData(e.target)].map(([k, v]) => [k, v.trim()]),
  );
  if (delivery().id === "pickup") delete customer.address;
  const message = C.orderMessage({
    storeName: STORE.name,
    lines: C.cartLines(cart, PRODUCTS),
    delivery: delivery(),
    customer,
  });
  // The cart is kept, because the customer has not pressed send in WhatsApp yet.
  window.open(C.whatsappUrl(STORE.whatsappNumber, message), "_blank", "noopener");
});

renderCategories();
renderProducts();
renderCart();

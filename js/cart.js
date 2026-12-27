// Pure functions with no DOM access, so they can be tested with Node.
// A cart is a plain object: { productId: quantity }.

export const MAX_QTY = 99;

export function setQty(cart, id, qty) {
  const next = { ...cart };
  const n = Math.min(MAX_QTY, Math.floor(qty));
  if (n > 0) next[id] = n;
  else delete next[id];
  return next;
}

export const addItem = (cart, id) => setQty(cart, id, (cart[id] ?? 0) + 1);

// Drops unknown products and bad quantities from a saved cart.
export function cleanCart(saved, products) {
  if (!saved || typeof saved !== "object") return {};
  return products.reduce(
    (cart, p) => (Number.isFinite(saved[p.id]) ? setQty(cart, p.id, saved[p.id]) : cart),
    {},
  );
}

export function cartLines(cart, products) {
  return products
    .filter((p) => cart[p.id])
    .map((p) => ({ ...p, qty: cart[p.id], total: p.price * cart[p.id] }));
}

export const subtotal = (lines) => lines.reduce((sum, l) => sum + l.total, 0);

export const itemCount = (cart) => Object.values(cart).reduce((a, b) => a + b, 0);

export const formatNaira = (n) => "₦" + n.toLocaleString("en-NG");

export function filterProducts(products, { query = "", category = "All", sort = "featured" } = {}) {
  const q = query.trim().toLowerCase();
  const list = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      `${p.name} ${p.description}`.toLowerCase().includes(q),
  );
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  return list;
}

export function orderMessage({ storeName, lines, delivery, customer }) {
  const sub = subtotal(lines);
  return [
    `New order for ${storeName}`,
    "",
    ...lines.map((l) => `${l.qty} x ${l.name}: ${formatNaira(l.total)}`),
    "",
    `Subtotal: ${formatNaira(sub)}`,
    `Delivery (${delivery.label}): ${formatNaira(delivery.fee)}`,
    `Total: ${formatNaira(sub + delivery.fee)}`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    customer.address && `Address: ${customer.address}`,
    customer.note && `Note: ${customer.note}`,
  ]
    .filter((line) => line === "" || line)
    .join("\n");
}

export function whatsappUrl(number, message) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

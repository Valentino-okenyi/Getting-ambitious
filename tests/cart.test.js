import test from "node:test";
import assert from "node:assert/strict";
import * as C from "../js/cart.js";

const products = [
  { id: "a", name: "Apple", category: "Food", price: 200, description: "red" },
  { id: "b", name: "Bag", category: "Fashion", price: 100, description: "blue" },
];

test("adds, caps and removes items", () => {
  assert.deepEqual(C.addItem(C.addItem({}, "a"), "a"), { a: 2 });
  assert.deepEqual(C.setQty({}, "a", 500), { a: C.MAX_QTY });
  assert.deepEqual(C.setQty({ a: 1 }, "a", 0), {});
});

test("cleans a saved cart", () => {
  assert.deepEqual(C.cleanCart({ a: 2, gone: 1, b: "x" }, products), { a: 2 });
  assert.deepEqual(C.cleanCart(null, products), {});
});

test("totals the cart", () => {
  const lines = C.cartLines({ a: 2, b: 1 }, products);
  assert.equal(C.subtotal(lines), 500);
});

test("filters and sorts without changing the source list", () => {
  assert.deepEqual(C.filterProducts(products, { sort: "low" }).map((p) => p.id), ["b", "a"]);
  assert.deepEqual(C.filterProducts(products, { query: "RED" }).map((p) => p.id), ["a"]);
  assert.equal(products[0].id, "a");
});

test("builds the WhatsApp order", () => {
  const message = C.orderMessage({
    storeName: "Shop",
    lines: C.cartLines({ a: 2 }, products),
    delivery: { label: "Within town", fee: 50 },
    customer: { name: "Ada", phone: "0800 000 0000", note: "" },
  });
  assert.match(message, /2 x Apple/);
  assert.match(message, /Total: ₦450/);
  assert.doesNotMatch(message, /Note:|Address:/);
  assert.ok(C.whatsappUrl("+234 1", "a&b").endsWith("2341?text=a%26b"));
});

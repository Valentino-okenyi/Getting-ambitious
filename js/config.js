// Edit this file to make the shop your own.
export const STORE = {
  name: "Demo Market",
  tagline: "A sample shop. Swap in your own products.",
  // International format, digits only, e.g. "234XXXXXXXXXX".
  // Left empty, WhatsApp asks the customer to pick a chat.
  whatsappNumber: "",
};

export const DELIVERY = [
  { id: "pickup", label: "Pick up", fee: 0 },
  { id: "local", label: "Within town", fee: 1500 },
  { id: "outside", label: "Outside town", fee: 3500 },
];

// Prices are whole naira.
export const PRODUCTS = [
  { id: "tote", name: "Canvas tote bag", category: "Fashion", price: 4500, icon: "👜", description: "Sturdy everyday bag with an inner pocket." },
  { id: "cap", name: "Classic cap", category: "Fashion", price: 3500, icon: "🧢", description: "Adjustable cotton cap." },
  { id: "tee", name: "Plain T-shirt", category: "Fashion", price: 6000, icon: "👕", description: "Soft unisex cotton tee." },
  { id: "earbuds", name: "Wireless earbuds", category: "Gadgets", price: 14500, icon: "🎧", description: "Bluetooth earbuds with a charging case." },
  { id: "power", name: "Power bank", category: "Gadgets", price: 12000, icon: "🔋", description: "10,000 mAh with two USB ports." },
  { id: "lamp", name: "Rechargeable lamp", category: "Gadgets", price: 7500, icon: "💡", description: "Keeps the light on when power goes out." },
  { id: "mug", name: "Ceramic mug", category: "Home", price: 3000, icon: "☕", description: "350 ml mug, dishwasher safe." },
  { id: "plant", name: "Desk plant", category: "Home", price: 5000, icon: "🪴", description: "Low-care plant in a small pot." },
  { id: "notebook", name: "Hardcover notebook", category: "Home", price: 2500, icon: "📓", description: "A5, 192 ruled pages." },
];

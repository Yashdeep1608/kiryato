export const ingredients = [
  { id: 'besan', name: 'Besan', unit: 'kg', reorderAt: 2 },
  { id: 'sugar', name: 'Sugar', unit: 'kg', reorderAt: 3 },
  { id: 'ghee', name: 'Ghee', unit: 'kg', reorderAt: 1.5 },
  { id: 'kaju', name: 'Cashew', unit: 'kg', reorderAt: 1.5 },
  { id: 'khoya', name: 'Khoya', unit: 'kg', reorderAt: 2 },
];

export const products = [
  { id: 'laddu', name: 'Besan Laddu', hindi: 'बेसन लड्डू', price: 560, accent: 'saffron', recipe: { besan: 0.5, sugar: 0.3, ghee: 0.2 }, description: 'Golden, slow-roasted and made for sharing.' },
  { id: 'katli', name: 'Kaju Katli', hindi: 'काजू कतली', price: 980, accent: 'silver', recipe: { kaju: 0.7, sugar: 0.25, ghee: 0.05 }, description: 'A festive favourite with a delicate finish.' },
  { id: 'milk-cake', name: 'Milk Cake', hindi: 'मिल्क केक', price: 640, accent: 'rose', recipe: { khoya: 0.75, sugar: 0.2, ghee: 0.05 }, description: 'Soft, rich and gently caramelised.' },
];

const round = (value, places = 3) => Number(value.toFixed(places));
const money = (value) => round(value, 2);
const uid = () => typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;

export function dayKey(date) {
  const d = date instanceof Date ? date : new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function atDayOffset(offset, hour) {
  const d = new Date();
  d.setHours(hour, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.toISOString();
}

function sampleOrder(id, offset, hour, channel, payment, lines) {
  return { id, at: atDayOffset(offset, hour), channel, payment, lines, total: money(lines.reduce((sum, line) => sum + line.quantity * products.find((p) => p.id === line.productId).price, 0)), sample: true };
}

export function createSeedState() {
  return {
    raw: {
      besan: { stock: 8, cost: 95 }, sugar: { stock: 12, cost: 48 }, ghee: { stock: 5, cost: 590 },
      kaju: { stock: 4, cost: 720 }, khoya: { stock: 6, cost: 310 },
    },
    finished: {
      laddu: { stock: 4, cost: 180 }, katli: { stock: 2.5, cost: 550 }, 'milk-cake': { stock: 3, cost: 270 },
    },
    purchases: [
      { id: 'sample-p1', at: atDayOffset(0, 7), ingredientId: 'khoya', quantity: 3, cost: 310, total: 930, supplier: 'Sample supplier', sample: true },
      { id: 'sample-p2', at: atDayOffset(-1, 10), ingredientId: 'besan', quantity: 5, cost: 95, total: 475, supplier: 'Sample supplier', sample: true },
    ],
    batches: [
      { id: 'sample-b1', at: atDayOffset(0, 8), productId: 'laddu', quantity: 2, cost: 375, sample: true },
    ],
    orders: [
      sampleOrder('sample-o1', 0, 10, 'Counter', 'UPI', [{ productId: 'laddu', quantity: 0.5 }, { productId: 'katli', quantity: 0.25 }]),
      sampleOrder('sample-o2', 0, 12, 'Counter', 'Cash', [{ productId: 'milk-cake', quantity: 0.5 }]),
      sampleOrder('sample-o3', 0, 15, 'Online demo', 'UPI', [{ productId: 'katli', quantity: 0.5 }]),
      sampleOrder('sample-o4', -1, 13, 'Counter', 'Cash', [{ productId: 'laddu', quantity: 1 }]),
      sampleOrder('sample-o5', -2, 11, 'Counter', 'UPI', [{ productId: 'milk-cake', quantity: 0.5 }]),
      sampleOrder('sample-o6', -4, 16, 'Counter', 'UPI', [{ productId: 'katli', quantity: 0.25 }]),
    ],
  };
}

export function purchaseIngredient(state, { ingredientId, quantity, cost, supplier }) {
  const ingredient = ingredients.find((item) => item.id === ingredientId);
  const qty = Number(quantity);
  const unitCost = Number(cost);
  if (!ingredient || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(unitCost) || unitCost <= 0) throw new Error('Choose an ingredient and enter a positive quantity and unit cost.');
  const current = state.raw[ingredientId];
  const nextStock = round(current.stock + qty);
  const averageCost = money((current.stock * current.cost + qty * unitCost) / nextStock);
  return {
    ...state,
    raw: { ...state.raw, [ingredientId]: { stock: nextStock, cost: averageCost } },
    purchases: [{ id: uid(), at: new Date().toISOString(), ingredientId, quantity: qty, cost: unitCost, total: money(qty * unitCost), supplier: supplier?.trim() || 'Local supplier', sample: false }, ...state.purchases],
  };
}

export function produceBatch(state, { productId, quantity }) {
  const product = products.find((item) => item.id === productId);
  const qty = Number(quantity);
  if (!product || !Number.isFinite(qty) || qty <= 0) throw new Error('Choose a sweet and a positive batch size.');
  const raw = { ...state.raw };
  let batchCost = 0;
  for (const [ingredientId, perKg] of Object.entries(product.recipe)) {
    const required = round(perKg * qty);
    const current = raw[ingredientId];
    if (current.stock + 0.000001 < required) throw new Error(`Not enough ${ingredients.find((i) => i.id === ingredientId).name}. Purchase more before preparing this batch.`);
    raw[ingredientId] = { ...current, stock: round(current.stock - required) };
    batchCost += required * current.cost;
  }
  const currentFinished = state.finished[productId];
  const nextStock = round(currentFinished.stock + qty);
  const averageCost = money((currentFinished.stock * currentFinished.cost + batchCost) / nextStock);
  return {
    ...state,
    raw,
    finished: { ...state.finished, [productId]: { stock: nextStock, cost: averageCost } },
    batches: [{ id: uid(), at: new Date().toISOString(), productId, quantity: qty, cost: money(batchCost), sample: false }, ...state.batches],
  };
}

export function sellProducts(state, { lines, channel, payment }) {
  if (!Array.isArray(lines) || lines.length === 0) throw new Error('Add at least one sweet to this order.');
  const finished = { ...state.finished };
  let total = 0;
  const cleanLines = [];
  for (const line of lines) {
    const product = products.find((item) => item.id === line.productId);
    const qty = Number(line.quantity);
    if (!product || !Number.isFinite(qty) || qty <= 0) throw new Error('Each order line needs a sweet and a positive quantity.');
    const current = finished[product.id];
    if (current.stock + 0.000001 < qty) throw new Error(`Only ${current.stock} kg of ${product.name} is available. Prepare another batch first.`);
    finished[product.id] = { ...current, stock: round(current.stock - qty) };
    cleanLines.push({ productId: product.id, quantity: qty });
    total += qty * product.price;
  }
  const order = { id: uid(), at: new Date().toISOString(), channel: channel || 'Counter', payment: payment || 'Cash', lines: cleanLines, total: money(total), sample: false };
  return { ...state, finished, orders: [order, ...state.orders] };
}

export function dailyStats(state, date = new Date()) {
  const today = dayKey(date);
  const orders = state.orders.filter((order) => dayKey(order.at) === today);
  const revenue = money(orders.reduce((sum, order) => sum + order.total, 0));
  const kilograms = round(orders.flatMap((order) => order.lines).reduce((sum, line) => sum + line.quantity, 0));
  const purchaseSpend = money(state.purchases.filter((purchase) => dayKey(purchase.at) === today).reduce((sum, purchase) => sum + purchase.total, 0));
  const byProduct = Object.fromEntries(products.map((product) => [product.id, 0]));
  orders.forEach((order) => order.lines.forEach((line) => { byProduct[line.productId] += line.quantity; }));
  const topProduct = products.reduce((best, product) => byProduct[product.id] > byProduct[best.id] ? product : best, products[0]);
  return { orders: orders.length, revenue, kilograms, averageOrder: orders.length ? money(revenue / orders.length) : 0, purchaseSpend, topProduct: orders.length ? topProduct : null };
}

export function lastSevenDays(state, now = new Date()) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(date.getDate() - (6 - index));
    return { date, key: dayKey(date), ...dailyStats(state, date) };
  });
}

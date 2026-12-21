export const STORE_KEY = 'kriyato.ecommerce.v1';

const initialProducts = [
  { id: 'arc-lamp', name: 'Arc Table Lamp', category: 'Lighting', price: 2499, compareAt: 3299, cost: 1150, stock: 14, art: 'lamp', tone: 'sand', tag: 'Bestseller', description: 'A warm, sculptural glow for the corners you love.' },
  { id: 'terra-vase', name: 'Terra Ceramic Vase', category: 'Decor', price: 1299, compareAt: 1699, cost: 540, stock: 22, art: 'vase', tone: 'rose', tag: 'New', description: 'A handmade look with an easy, everyday silhouette.' },
  { id: 'nest-chair', name: 'Nest Accent Chair', category: 'Furniture', price: 8999, compareAt: 10999, cost: 5100, stock: 7, art: 'chair', tone: 'olive', tag: 'Limited', description: 'A generous seat with a quiet, contemporary profile.' },
  { id: 'woven-basket', name: 'Woven Storage Basket', category: 'Decor', price: 1599, compareAt: 1999, cost: 690, stock: 18, art: 'basket', tone: 'cream', tag: 'Popular', description: 'Good-looking storage for blankets, books and more.' },
  { id: 'linen-cushion', name: 'Linen Cushion Set', category: 'Textiles', price: 1199, compareAt: 1599, cost: 490, stock: 26, art: 'cushion', tone: 'lilac', tag: 'Bundle', description: 'Two soft layers that bring the whole room together.' },
  { id: 'halo-pendant', name: 'Halo Pendant Light', category: 'Lighting', price: 4299, compareAt: 5299, cost: 2100, stock: 9, art: 'pendant', tone: 'blue', tag: 'Editor pick', description: 'A statement above the table, without stealing the room.' },
  { id: 'daily-bowl', name: 'Everyday Bowl Set', category: 'Dining', price: 1799, compareAt: 2299, cost: 770, stock: 30, art: 'bowl', tone: 'peach', tag: 'Set of 4', description: 'Simple shapes made for everyday tables.' },
  { id: 'amber-candle', name: 'Amber Glow Candle', category: 'Decor', price: 899, compareAt: 1199, cost: 340, stock: 35, art: 'candle', tone: 'amber', tag: 'Giftable', description: 'A little warmth for slower evenings.' },
];

const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60000).toISOString();
const sampleEvents = () => [
  { id: 'sample-event-1', session: 'AD-101', source: 'Instagram', type: 'product_view', productId: 'arc-lamp', at: minutesAgo(570) },
  { id: 'sample-event-2', session: 'AD-101', source: 'Instagram', type: 'add_cart', productId: 'arc-lamp', at: minutesAgo(565) },
  { id: 'sample-event-3', session: 'AD-101', source: 'Instagram', type: 'checkout_start', at: minutesAgo(560) },
  { id: 'sample-event-4', session: 'AD-102', source: 'Google', type: 'product_view', productId: 'nest-chair', at: minutesAgo(420) },
  { id: 'sample-event-5', session: 'AD-102', source: 'Google', type: 'wishlist', productId: 'nest-chair', at: minutesAgo(418) },
  { id: 'sample-event-6', session: 'AD-103', source: 'Direct', type: 'product_view', productId: 'terra-vase', at: minutesAgo(300) },
  { id: 'sample-event-7', session: 'AD-103', source: 'Direct', type: 'add_cart', productId: 'terra-vase', at: minutesAgo(297) },
  { id: 'sample-event-8', session: 'AD-104', source: 'Instagram', type: 'product_view', productId: 'linen-cushion', at: minutesAgo(200) },
  { id: 'sample-event-9', session: 'AD-104', source: 'Instagram', type: 'add_cart', productId: 'linen-cushion', at: minutesAgo(198) },
  { id: 'sample-event-10', session: 'AD-104', source: 'Instagram', type: 'order_placed', at: minutesAgo(190) },
  { id: 'sample-event-11', session: 'AD-105', source: 'Google', type: 'product_view', productId: 'halo-pendant', at: minutesAgo(115) },
  { id: 'sample-event-12', session: 'AD-105', source: 'Google', type: 'add_cart', productId: 'halo-pendant', at: minutesAgo(110) },
];

export function seedStore() {
  return {
    products: initialProducts,
    categories: ['Lighting', 'Decor', 'Furniture', 'Textiles', 'Dining'],
    banners: [
      { id: 'banner-1', title: 'A softer way to live.', subtitle: 'Thoughtful pieces for the spaces you call yours.', active: true, theme: 'clay' },
      { id: 'banner-2', title: 'The little things, beautifully done.', subtitle: 'Discover everyday details with lasting appeal.', active: true, theme: 'sage' },
    ],
    offers: [
      { id: 'offer-1', title: 'The warm home edit', category: 'Lighting', percent: 15, active: true },
      { id: 'offer-2', title: 'Small joys, big mood', category: 'Decor', percent: 10, active: true },
    ],
    coupons: [{ code: 'HELLO10', percent: 10, min: 2000, active: true }, { code: 'ROOM15', percent: 15, min: 5000, active: true }],
    cart: {}, wishlist: [], coupon: '', orders: [
      { id: 'NL-2401', at: minutesAgo(6000), customer: 'Sample buyer', city: 'Jaipur', paymentMethod: 'UPI', paymentStatus: 'Simulated paid', status: 'Delivered', lines: [{ id: 'terra-vase', name: 'Terra Ceramic Vase', qty: 2, price: 1299, cost: 540 }], subtotal: 2598, discount: 0, shipping: 0, total: 2598, sample: true },
      { id: 'NL-2402', at: minutesAgo(4200), customer: 'Sample buyer', city: 'Jodhpur', paymentMethod: 'Card', paymentStatus: 'Simulated paid', status: 'Shipped', lines: [{ id: 'arc-lamp', name: 'Arc Table Lamp', qty: 1, price: 2499, cost: 1150 }, { id: 'amber-candle', name: 'Amber Glow Candle', qty: 1, price: 899, cost: 340 }], subtotal: 3398, discount: 340, shipping: 0, total: 3058, sample: true },
      { id: 'NL-2403', at: minutesAgo(190), customer: 'Sample buyer', city: 'Udaipur', paymentMethod: 'Cash on delivery', paymentStatus: 'Pending on delivery', status: 'Processing', lines: [{ id: 'linen-cushion', name: 'Linen Cushion Set', qty: 1, price: 1199, cost: 490 }], subtotal: 1199, discount: 0, shipping: 99, total: 1298, sample: true },
    ],
    events: sampleEvents(),
    expenses: [{ id: 'expense-1', title: 'Sample campaign spend', amount: 850 }, { id: 'expense-2', title: 'Sample packing & operations', amount: 620 }],
  };
}

export function money(value) { return `₹${Number(value || 0).toLocaleString('en-IN')}`; }
export function recordEvent(state, session, type, productId, source = 'Local demo') {
  const event = { id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, session, source, type, productId, at: new Date().toISOString() };
  return { ...state, events: [...state.events.slice(-149), event] };
}
export function cartCount(state) { return Object.values(state.cart).reduce((sum, qty) => sum + qty, 0); }
export function cartLines(state) { return Object.entries(state.cart).map(([id, qty]) => ({ product: state.products.find((item) => item.id === id), qty })).filter((line) => line.product && line.qty > 0); }
export function cartTotals(state) {
  const subtotal = cartLines(state).reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const offerDiscount = cartLines(state).reduce((sum, line) => {
    const offer = state.offers.find((item) => item.active && item.category === line.product.category);
    return sum + (offer ? Math.round(line.product.price * line.qty * offer.percent / 100) : 0);
  }, 0);
  const coupon = state.coupons.find((item) => item.code === state.coupon && item.active && subtotal - offerDiscount >= item.min);
  const couponDiscount = coupon ? Math.round((subtotal - offerDiscount) * coupon.percent / 100) : 0;
  const discount = offerDiscount + couponDiscount;
  const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 99;
  return { subtotal, offerDiscount, couponDiscount, discount, shipping, total: subtotal - discount + shipping, coupon };
}
export function addToCart(state, id) {
  const product = state.products.find((item) => item.id === id);
  if (!product || product.stock < 1) throw new Error('This item is out of stock.');
  const qty = state.cart[id] || 0;
  if (qty >= product.stock) throw new Error(`Only ${product.stock} available in this demo.`);
  return { ...state, cart: { ...state.cart, [id]: qty + 1 } };
}
export function setCartQty(state, id, qty) {
  const product = state.products.find((item) => item.id === id);
  if (!product) return state;
  const cart = { ...state.cart };
  if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, product.stock);
  return { ...state, cart };
}
export function placeOrder(state, details) {
  const lines = cartLines(state).map(({ product, qty }) => ({ id: product.id, name: product.name, qty, price: product.price, cost: product.cost }));
  if (!lines.length) throw new Error('Add an item before checkout.');
  if (lines.some((line) => state.products.find((product) => product.id === line.id).stock < line.qty)) throw new Error('Stock changed. Review the cart.');
  if (!details.customer?.trim() || !details.city?.trim()) throw new Error('Enter a sample name and city.');
  const totals = cartTotals(state);
  const order = { id: `NL-${String(Date.now()).slice(-6)}`, at: new Date().toISOString(), customer: details.customer.trim(), city: details.city.trim(), paymentMethod: details.paymentMethod, paymentStatus: details.paymentMethod === 'Cash on delivery' ? 'Pending on delivery' : 'Simulated paid', status: 'Processing', lines, ...totals, coupon: undefined, couponCode: state.coupon || null, sample: true };
  return { ...state, products: state.products.map((product) => ({ ...product, stock: product.stock - (state.cart[product.id] || 0) })), orders: [order, ...state.orders], cart: {}, coupon: '' };
}
export function analytics(state, currentSession) {
  const revenue = state.orders.reduce((sum, order) => sum + order.subtotal - order.discount, 0);
  const cogs = state.orders.reduce((sum, order) => sum + order.lines.reduce((lineSum, line) => lineSum + line.cost * line.qty, 0), 0);
  const expenses = state.expenses.reduce((sum, item) => sum + item.amount, 0);
  const sessions = Object.values(state.events.reduce((map, event) => {
    const item = map[event.session] || { id: event.session, source: event.source, types: [], lastAt: event.at };
    item.types.push(event.type); item.lastAt = event.at; map[event.session] = item; return map;
  }, {})).map((item) => ({ ...item, status: item.types.includes('order_placed') ? 'Converted' : item.id === currentSession && cartCount(state) > 0 ? 'Active cart' : item.types.includes('add_cart') ? 'Abandoned cart signal' : item.types.includes('wishlist') || item.types.filter((type) => type === 'product_view').length > 1 ? 'High intent' : 'Browsing' }));
  return { revenue, cogs, grossProfit: revenue - cogs, expenses, netEstimate: revenue - cogs - expenses, sessions, abandoned: sessions.filter((item) => item.status === 'Abandoned cart signal').length, active: sessions.filter((item) => item.status === 'Active cart').length, highIntent: sessions.filter((item) => item.status === 'High intent').length, views: state.events.filter((item) => item.type === 'product_view').length, adds: state.events.filter((item) => item.type === 'add_cart').length };
}

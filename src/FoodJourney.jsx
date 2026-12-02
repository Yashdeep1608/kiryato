import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BarChart3, Check, ChevronRight, ClipboardList, Factory, Package, Plus, RotateCcw, ShoppingBag, Store, Truck, X } from 'lucide-react';
import { createSeedState, dailyStats, dayKey, ingredients, lastSevenDays, produceBatch, products, purchaseIngredient, sellProducts } from './foodModel.js';
import { trackEvent } from './analytics.js';
import './food.css';

const STORAGE_KEY = 'kriyato.food-journey.v1';
const rupees = (value) => `₹${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
const qty = (value) => `${Number(value).toLocaleString('en-IN', { maximumFractionDigits: 3 })} kg`;
const when = (date) => new Date(date).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const productName = (id) => products.find((item) => item.id === id)?.name || id;
const ingredientName = (id) => ingredients.find((item) => item.id === id)?.name || id;

function loadState() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (saved?.raw && saved?.finished && Array.isArray(saved.orders) && Array.isArray(saved.purchases) && Array.isArray(saved.batches)) return saved;
  } catch { /* Reset a broken browser copy to the demo data. */ }
  return createSeedState();
}

function SweetArt({ type }) {
  return <div className={`fj-sweet-art fj-art-${type}`} aria-hidden="true"><div className="fj-art-ring" /><span className="fj-sweet-one" /><span className="fj-sweet-two" /><span className="fj-sweet-three" /><i>✦</i></div>;
}

function Shopfront({ state, onOrder, notice, setNotice }) {
  const [cart, setCart] = useState({});
  const cartRef = useRef({});
  const orderedRef = useRef(false);
  const abandonReportedRef = useRef(false);
  useEffect(() => {
    const abandoned = () => {
      const entries = Object.entries(cartRef.current).filter(([, amount]) => amount > 0);
      if (!orderedRef.current && !abandonReportedRef.current && entries.length) {
        abandonReportedRef.current = true;
        trackEvent('demo_cart_abandon', { demo: 'food', quantity: entries.reduce((sum, [, amount]) => sum + amount, 0) });
      }
    };
    window.addEventListener('pagehide', abandoned);
    return () => { window.removeEventListener('pagehide', abandoned); abandoned(); };
  }, []);
  const [weight, setWeight] = useState({ laddu: 0.5, katli: 0.25, 'milk-cake': 0.5 });
  const lines = products.filter((p) => cart[p.id] > 0).map((p) => ({ productId: p.id, quantity: Number(cart[p.id].toFixed(3)) }));
  const total = lines.reduce((sum, line) => sum + line.quantity * products.find((p) => p.id === line.productId).price, 0);
  const add = (id) => {
    const amount = Number(weight[id]);
    const next = Number(((cart[id] || 0) + amount).toFixed(3));
    if (next > state.finished[id].stock) { setNotice({ type: 'error', text: `Only ${qty(state.finished[id].stock)} of ${productName(id)} is available in this demo.` }); return; }
    const updated = { ...cart, [id]: next };
    cartRef.current = updated;
    orderedRef.current = false;
    abandonReportedRef.current = false;
    setCart(updated);
    trackEvent('demo_cart_add', { demo: 'food', item_id: id, quantity: amount });
    if (Object.values(cart).every((value) => !value)) trackEvent('intent_signal', { demo: 'food', action: 'sample_cart_started' });
    setNotice(null);
  };
  const placeOrder = () => {
    if (onOrder({ lines, channel: 'Online demo', payment: 'Demo checkout' })) {
      orderedRef.current = true;
      cartRef.current = {};
      trackEvent('demo_order', { demo: 'food', quantity: lines.reduce((sum, line) => sum + line.quantity, 0), value: total });
      setCart({});
    }
  };
  return <>
    <section className="fj-shop-hero"><div className="fj-container fj-hero-grid"><div><span className="fj-eyebrow">THE LOCAL SWEET SHOP · A KRIYATO CONCEPT</span><h1>Every celebration<br />deserves a little <em>meetha.</em></h1><p>Freshly made favourites for the everyday moments worth sharing. Explore the menu and try a sample order.</p><a className="fj-button fj-button-light" href="#fj-menu">Explore sweets <ArrowRight size={18} /></a><div className="fj-hero-detail"><span>✦ Made with care</span><span>✦ Shared with joy</span><span>✦ Fictional demo</span></div></div><div className="fj-hero-art"><div className="fj-hero-plate"><SweetArt type="laddu" /></div><span className="fj-hero-stamp">A LITTLE<br />SWEETER<br />EVERY DAY ✴</span></div></div></section>
    <section className="fj-intro fj-container"><div><span className="fj-kicker">WELCOME TO MADHUR</span><h2>A taste of home,<br /><em>beautifully shared.</em></h2></div><p>This fictional misthan bhandar shows how a neighbourhood shop could present its sweets online while keeping purchases, batches, sales and stock connected behind the counter.</p></section>
    <section id="fj-menu" className="fj-menu-section"><div className="fj-container"><div className="fj-section-heading"><div><span className="fj-kicker">OUR SAMPLE MENU</span><h2>The favourites table.</h2></div><span>Prices and stock are illustrative.</span></div><div className="fj-product-grid">{products.map((product) => <article className="fj-product" key={product.id}><SweetArt type={product.id} /><div className="fj-product-body"><span className="fj-hindi">{product.hindi}</span><div className="fj-product-title"><h3>{product.name}</h3><strong>{rupees(product.price)} <small>/ kg</small></strong></div><p>{product.description}</p><div className="fj-stock-note"><span className={state.finished[product.id].stock < 0.25 ? 'fj-dot-low' : ''} /> {qty(state.finished[product.id].stock)} available</div><div className="fj-product-action"><label>Pack size <select aria-label={`${product.name} pack size`} value={weight[product.id]} onChange={(event) => setWeight({ ...weight, [product.id]: Number(event.target.value) })}><option value="0.25">250 g</option><option value="0.5">500 g</option><option value="1">1 kg</option></select></label><button type="button" onClick={() => add(product.id)} disabled={state.finished[product.id].stock < 0.25}><Plus size={17} /> Add</button></div></div></article>)}</div></div></section>
    <section className="fj-cart-section"><div className="fj-container fj-cart-grid"><div><span className="fj-kicker">TRY THE JOURNEY</span><h2>Your sweet box.</h2><p>Place a sample order to see stock and the owner’s sales desk update together. Nothing is purchased or sent.</p></div><div className="fj-cart"><div className="fj-cart-head"><ShoppingBag size={20} /><strong>Sample order</strong><span>{lines.length} items</span></div>{lines.length ? lines.map((line) => <div className="fj-cart-line" key={line.productId}><div><strong>{productName(line.productId)}</strong><small>{qty(line.quantity)}</small></div><strong>{rupees(line.quantity * products.find((p) => p.id === line.productId).price)}</strong><button type="button" aria-label={`Remove ${productName(line.productId)}`} onClick={() => { const updated = { ...cart, [line.productId]: 0 }; cartRef.current = updated; setCart(updated); }}><X size={17} /></button></div>) : <p className="fj-cart-empty">Choose a sweet above to fill the box.</p>}<div className="fj-cart-total"><span>Total</span><strong>{rupees(total)}</strong></div><button className="fj-button fj-button-dark fj-wide" type="button" disabled={!lines.length} onClick={placeOrder}>Place sample order <ArrowRight size={17} /></button></div></div></section>
    {notice && <div className={`fj-toast fj-toast-${notice.type}`} role="status"><span>{notice.text}</span><button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}><X size={16} /></button></div>}
  </>;
}

function Overview({ state }) {
  const today = dailyStats(state);
  const days = lastSevenDays(state);
  const max = Math.max(...days.map((d) => d.revenue), 1);
  const low = ingredients.filter((i) => state.raw[i.id].stock <= i.reorderAt);
  return <><div className="fj-desk-heading"><div><span className="fj-kicker">LIVE DEMO WORKSPACE</span><h2>Today at a glance.</h2><p>Sample figures and your actions in this browser for {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}.</p></div><span className="fj-today-pill">● {dayKey(new Date())}</span></div><div className="fj-stats"><div><span>Sales today</span><strong>{rupees(today.revenue)}</strong><small>Across sample and new orders</small></div><div><span>Orders today</span><strong>{today.orders}</strong><small>Counter + online demo</small></div><div><span>Sweets sold</span><strong>{qty(today.kilograms)}</strong><small>{today.topProduct ? `${today.topProduct.name} leads today` : 'No orders yet'}</small></div><div><span>Average order</span><strong>{rupees(today.averageOrder)}</strong><small>{rupees(today.purchaseSpend)} purchased today</small></div></div><div className="fj-desk-grid"><article className="fj-panel fj-chart-panel"><div className="fj-panel-head"><div><span className="fj-kicker">SALES PULSE</span><h3>Last seven days</h3></div><BarChart3 size={21} /></div><div className="fj-chart">{days.map((day) => <div className="fj-chart-day" key={day.key} title={`${day.key}: ${rupees(day.revenue)}, ${day.orders} orders`}><span>{rupees(day.revenue)}</span><div><i style={{ height: `${Math.max(5, day.revenue / max * 100)}%` }} /></div><small>{day.date.toLocaleDateString('en-IN', { weekday: 'short' })}</small></div>)}</div></article><article className="fj-panel"><div className="fj-panel-head"><div><span className="fj-kicker">STOCK WATCH</span><h3>Ingredients</h3></div><Package size={21} /></div>{ingredients.map((item) => <div className="fj-stock-row" key={item.id}><span>{item.name}</span><strong>{qty(state.raw[item.id].stock)}</strong><small className={state.raw[item.id].stock <= item.reorderAt ? 'fj-low' : ''}>{state.raw[item.id].stock <= item.reorderAt ? 'Buy soon' : 'Ready'}</small></div>)}<p className="fj-panel-foot">{low.length ? `${low.length} ingredient${low.length > 1 ? 's' : ''} at or below reorder level.` : 'All sample ingredients are above reorder level.'}</p></article></div><div className="fj-panel"><div className="fj-panel-head"><div><span className="fj-kicker">RECENT ACTIVITY</span><h3>Latest orders</h3></div><ShoppingBag size={21} /></div><OrderTable orders={state.orders.slice(0, 5)} /></div></>;
}

function OrderTable({ orders }) {
  return <div className="fj-table-wrap"><table className="fj-table"><thead><tr><th>Time</th><th>Sweets</th><th>Channel</th><th>Payment</th><th>Total</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td>{when(order.at)}{order.sample && <small>Sample</small>}</td><td>{order.lines.map((line) => `${productName(line.productId)} ${qty(line.quantity)}`).join(' · ')}</td><td>{order.channel}</td><td>{order.payment}</td><td><strong>{rupees(order.total)}</strong></td></tr>)}</tbody></table></div>;
}

function Purchases({ state, onPurchase }) {
  const [form, setForm] = useState({ ingredientId: 'besan', quantity: '2', cost: '95', supplier: '' });
  const submit = (event) => { event.preventDefault(); if (onPurchase(form)) setForm({ ...form, quantity: '' }); };
  return <><DeskHeading kicker="BUY INGREDIENTS" title="Stock the shelves." text="Record a sample purchase. Raw stock and today’s purchase spend update immediately." /><div className="fj-work-grid"><form className="fj-panel fj-form" onSubmit={submit}><h3>New purchase</h3><label>Ingredient<select value={form.ingredientId} onChange={(e) => { const id = e.target.value; setForm({ ...form, ingredientId: id, cost: String(state.raw[id].cost) }); }}>{ingredients.map((i) => <option value={i.id} key={i.id}>{i.name}</option>)}</select></label><div className="fj-form-two"><label>Quantity (kg)<input type="number" min="0.001" step="0.001" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required /></label><label>Cost / kg (₹)<input type="number" min="0.01" step="0.01" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} required /></label></div><label>Supplier name<input value={form.supplier} placeholder="Local supplier" onChange={(e) => setForm({ ...form, supplier: e.target.value })} /></label><div className="fj-form-total">Purchase total <strong>{rupees((Number(form.quantity) || 0) * (Number(form.cost) || 0))}</strong></div><button className="fj-button fj-button-dark" type="submit">Record purchase <Plus size={17} /></button></form><div className="fj-panel"><div className="fj-panel-head"><div><span className="fj-kicker">RAW INVENTORY</span><h3>Available ingredients</h3></div><Truck size={21} /></div>{ingredients.map((i) => <div className="fj-inventory-line" key={i.id}><div><strong>{i.name}</strong><small>Reorder at {qty(i.reorderAt)}</small></div><span className={state.raw[i.id].stock <= i.reorderAt ? 'fj-low' : ''}>{qty(state.raw[i.id].stock)}</span></div>)}<p className="fj-panel-foot">Average unit cost updates when you buy more stock.</p></div></div><div className="fj-panel"><div className="fj-panel-head"><div><span className="fj-kicker">PURCHASE LOG</span><h3>Recent purchases</h3></div><ClipboardList size={21} /></div><div className="fj-table-wrap"><table className="fj-table"><thead><tr><th>Date</th><th>Ingredient</th><th>Supplier</th><th>Quantity</th><th>Total</th></tr></thead><tbody>{state.purchases.map((p) => <tr key={p.id}><td>{when(p.at)}{p.sample && <small>Sample</small>}</td><td>{ingredientName(p.ingredientId)}</td><td>{p.supplier}</td><td>{qty(p.quantity)}</td><td><strong>{rupees(p.total)}</strong></td></tr>)}</tbody></table></div></div></>;
}

function Production({ state, onProduce }) {
  const [productId, setProductId] = useState('laddu');
  const [quantity, setQuantity] = useState('1');
  const product = products.find((p) => p.id === productId);
  const canMake = Object.entries(product.recipe).every(([id, amount]) => state.raw[id].stock + 0.000001 >= amount * Number(quantity));
  const submit = (event) => { event.preventDefault(); if (onProduce({ productId, quantity })) setQuantity(''); };
  return <><DeskHeading kicker="PREPARE A BATCH" title="From ingredients to sweets." text="Use an illustrative recipe to consume raw stock and add finished sweets to the menu." /><div className="fj-work-grid"><form className="fj-panel fj-form" onSubmit={submit}><h3>New batch</h3><label>Sweet<select value={productId} onChange={(e) => setProductId(e.target.value)}>{products.map((p) => <option value={p.id} key={p.id}>{p.name}</option>)}</select></label><label>Batch size (kg)<input type="number" min="0.001" step="0.001" value={quantity} onChange={(e) => setQuantity(e.target.value)} required /></label><div className="fj-recipe"><strong>Sample ingredient plan</strong>{Object.entries(product.recipe).map(([id, amount]) => <div key={id}><span>{ingredientName(id)}</span><span>{qty(amount * (Number(quantity) || 0))} needed · {qty(state.raw[id].stock)} in stock</span></div>)}</div><p className={canMake ? 'fj-hint' : 'fj-hint fj-low'}>{canMake ? 'Enough ingredients for this batch.' : 'Purchase more ingredients to make this batch.'}</p><button className="fj-button fj-button-dark" type="submit">Prepare sample batch <Factory size={17} /></button></form><div className="fj-panel"><div className="fj-panel-head"><div><span className="fj-kicker">READY TO SELL</span><h3>Finished sweets</h3></div><Store size={21} /></div>{products.map((p) => <div className="fj-inventory-line" key={p.id}><div><strong>{p.name}</strong><small>{rupees(p.price)} / kg</small></div><span>{qty(state.finished[p.id].stock)}</span></div>)}<p className="fj-panel-foot">New batches appear on the customer menu immediately.</p></div></div><div className="fj-panel"><div className="fj-panel-head"><div><span className="fj-kicker">BATCH LOG</span><h3>Recent production</h3></div><ClipboardList size={21} /></div><div className="fj-table-wrap"><table className="fj-table"><thead><tr><th>Date</th><th>Sweet</th><th>Batch size</th><th>Ingredient cost</th></tr></thead><tbody>{state.batches.map((b) => <tr key={b.id}><td>{when(b.at)}{b.sample && <small>Sample</small>}</td><td>{productName(b.productId)}</td><td>{qty(b.quantity)}</td><td>{rupees(b.cost)}</td></tr>)}</tbody></table></div></div></>;
}

function Sales({ state, onOrder }) {
  const [productId, setProductId] = useState('laddu');
  const [quantity, setQuantity] = useState('0.5');
  const [payment, setPayment] = useState('UPI');
  const product = products.find((p) => p.id === productId);
  const submit = (event) => { event.preventDefault(); if (onOrder({ lines: [{ productId, quantity }], channel: 'Counter', payment })) setQuantity(''); };
  return <><DeskHeading kicker="COUNTER SALES" title="Every sale, accounted for." text="Record a sample counter sale. Finished stock, today’s figures and the order log update together." /><div className="fj-work-grid"><form className="fj-panel fj-form" onSubmit={submit}><h3>New counter sale</h3><label>Sweet<select value={productId} onChange={(e) => setProductId(e.target.value)}>{products.map((p) => <option value={p.id} key={p.id}>{p.name}</option>)}</select></label><div className="fj-form-two"><label>Quantity (kg)<input type="number" min="0.001" step="0.001" value={quantity} onChange={(e) => setQuantity(e.target.value)} required /></label><label>Payment<select value={payment} onChange={(e) => setPayment(e.target.value)}><option>UPI</option><option>Cash</option></select></label></div><p className="fj-hint">{qty(state.finished[productId].stock)} available to sell.</p><div className="fj-form-total">Sale total <strong>{rupees((Number(quantity) || 0) * product.price)}</strong></div><button className="fj-button fj-button-dark" type="submit">Record sample sale <Plus size={17} /></button></form><div className="fj-panel fj-sales-aside"><span className="fj-kicker">TODAY’S COUNTER</span><strong>{rupees(dailyStats(state).revenue)}</strong><p>Sales across sample counter and online demo orders. Each new sale is logged with its channel and payment method.</p><div><ShoppingBag size={19} /> {dailyStats(state).orders} orders today</div></div></div><div className="fj-panel"><div className="fj-panel-head"><div><span className="fj-kicker">ORDER LOG</span><h3>All sample orders</h3></div><ClipboardList size={21} /></div><OrderTable orders={state.orders} /></div></>;
}

function DeskHeading({ kicker, title, text }) { return <div className="fj-desk-heading"><div><span className="fj-kicker">{kicker}</span><h2>{title}</h2><p>{text}</p></div></div>; }

function OwnerDesk({ state, onPurchase, onProduce, onOrder, onReset, notice, setNotice }) {
  const [tab, setTab] = useState('overview');
  const tabs = [{ id: 'overview', label: 'Overview', icon: BarChart3 }, { id: 'purchases', label: 'Purchases', icon: Truck }, { id: 'production', label: 'Production', icon: Factory }, { id: 'sales', label: 'Sales', icon: ShoppingBag }];
  return <section className="fj-desk"><div className="fj-container"><div className="fj-desk-top"><div><span>✳ MADHUR / OWNER DESK</span><small>Connected operations · fictional data</small></div><button type="button" onClick={onReset}><RotateCcw size={15} /> Reset demo</button></div><div className="fj-tabs" role="tablist" aria-label="Owner desk sections">{tabs.map((item) => <button type="button" role="tab" aria-selected={tab === item.id} className={tab === item.id ? 'active' : ''} onClick={() => { setTab(item.id); setNotice(null); }} key={item.id}><item.icon size={17} /> {item.label}</button>)}</div>{notice && <div className={`fj-message fj-message-${notice.type}`} role="status"><span>{notice.type === 'success' ? <Check size={17} /> : <X size={17} />} {notice.text}</span><button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}><X size={16} /></button></div>}{tab === 'overview' && <Overview state={state} />}{tab === 'purchases' && <Purchases state={state} onPurchase={onPurchase} />}{tab === 'production' && <Production state={state} onProduce={onProduce} />}{tab === 'sales' && <Sales state={state} onOrder={onOrder} />}</div></section>;
}

export default function FoodJourney() {
  const [state, setState] = useState(loadState);
  const [view, setView] = useState('shop');
  const [notice, setNotice] = useState(null);
  useEffect(() => { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }, [state]);
  const act = (operation, input, success) => { try { const next = operation(state, input); setState(next); setNotice({ type: 'success', text: success }); return true; } catch (error) { setNotice({ type: 'error', text: error.message }); return false; } };
  const reset = () => { setState(createSeedState()); setNotice({ type: 'success', text: 'Sample stock and activity restored.' }); };
  return <div className="fj"><div className="fj-demo-strip"><span>✳ KRIYATO CONCEPT DEMO</span><span>Fictional business · sample prices and data · no real orders or payments</span><a href="./"><ArrowLeft size={14} /> Back to Kriyato</a></div><header className="fj-header"><div className="fj-container fj-header-inner"><button type="button" className="fj-brand" onClick={() => setView('shop')} aria-label="Madhur Misthan Bhandar home"><span className="fj-brand-mark">म</span><span>MADHUR<small>MISTHAN BHANDAR</small></span></button><nav aria-label="Demo navigation"><button type="button" className={view === 'shop' ? 'selected' : ''} onClick={() => { setView('shop'); setNotice(null); }}>Sweet shop</button><button type="button" className={view === 'desk' ? 'selected' : ''} onClick={() => { setView('desk'); setNotice(null); }}>Owner desk <ChevronRight size={15} /></button></nav></div></header>{view === 'shop' ? <Shopfront state={state} onOrder={(input) => act(sellProducts, input, 'Sample order placed. Open the Owner desk to see the updated sale and stock.')} notice={notice} setNotice={setNotice} /> : <OwnerDesk state={state} onPurchase={(input) => act(purchaseIngredient, input, 'Purchase recorded. Raw stock and spend updated.')} onProduce={(input) => act(produceBatch, input, 'Batch prepared. Ingredients used and finished stock updated.')} onOrder={(input) => act(sellProducts, input, 'Counter sale recorded. Stock and today’s figures updated.')} onReset={reset} notice={notice} setNotice={setNotice} />}<footer className="fj-footer"><div className="fj-container"><span>✳ Madhur is a fictional Kriyato concept.</span><span>Recipes, prices, stock and orders are illustrative and stored only in this browser.</span><a href="./">Explore Kriyato <ArrowRight size={15} /></a></div></footer></div>;
}

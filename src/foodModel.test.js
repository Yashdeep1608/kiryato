import test from 'node:test';
import assert from 'node:assert/strict';
import { createSeedState, dailyStats, produceBatch, purchaseIngredient, sellProducts } from './foodModel.js';

test('purchase, batch and sale update the connected stocks and today\'s figures', () => {
  const start = createSeedState();
  const bought = purchaseIngredient(start, { ingredientId: 'besan', quantity: 2, cost: 100, supplier: 'Demo supplier' });
  assert.equal(bought.raw.besan.stock, 10);
  const made = produceBatch(bought, { productId: 'laddu', quantity: 2 });
  assert.equal(made.raw.besan.stock, 9);
  assert.equal(made.raw.sugar.stock, 11.4);
  assert.equal(made.raw.ghee.stock, 4.6);
  assert.equal(made.finished.laddu.stock, 6);
  const sold = sellProducts(made, { lines: [{ productId: 'laddu', quantity: 0.5 }], channel: 'Counter', payment: 'UPI' });
  assert.equal(sold.finished.laddu.stock, 5.5);
  assert.equal(sold.orders[0].total, 280);
  assert.equal(dailyStats(sold).orders, dailyStats(start).orders + 1);
  assert.equal(dailyStats(sold).revenue, dailyStats(start).revenue + 280);
});

test('insufficient ingredients or finished sweets do not change stock', () => {
  const start = createSeedState();
  assert.throws(() => produceBatch(start, { productId: 'katli', quantity: 20 }), /Not enough/);
  assert.throws(() => sellProducts(start, { lines: [{ productId: 'katli', quantity: 20 }] }), /Only/);
  assert.equal(start.raw.kaju.stock, 4);
  assert.equal(start.finished.katli.stock, 2.5);
});

'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');

var inventory = require('../lib/inventory');
var orders = require('../lib/orders');

test('inventory check allows selling the last sellable unit', function () {
  var products = [
    { id: 1, name: 'Sample product', stock: 4, reserved: 0 }
  ];
  var firstSale = [{ id: 1, qty: 3 }];

  assert.deepEqual(inventory.check(products, firstSale), { ok: true });
  inventory.reserve(products, firstSale);
  assert.equal(inventory.getSellableStock(products[0]), 1);

  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 1 }]), { ok: true });
});

test('cancelling an id-based order restores deducted stock', function () {
  var db = {
    products: [
      { id: 1, name: 'Sample product', stock: 5, reserved: 0 }
    ],
    orders: [],
    customers: [],
    nextOrderId: 1001
  };
  var items = [{ id: 1, name: 'Sample product', price: 10, qty: 2 }];

  inventory.reserve(db.products, items);
  var order = orders.add(db, { items: items, total: 20 });
  assert.equal(db.products[0].stock, 3);

  var result = orders.cancel(db, order.id, 'Test cancellation');

  assert.equal(result.ok, true);
  assert.equal(result.order.status, 'cancelled');
  assert.equal(db.products[0].stock, 5);
  assert.equal(db.products[0].reserved, 0);
});

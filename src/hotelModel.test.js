import test from 'node:test';
import assert from 'node:assert/strict';
import { dayKey, hotelInsights, minimumRoomCount, nightsBetween, placeBooking, quote, remainingRooms, seedHotel } from './hotelModel.js';

test('a booking reduces availability for overlapping nights but not checkout day', () => {
  const state = seedHotel();
  const before = remainingRooms(state, 'courtyard', dayKey(2), dayKey(3));
  const next = placeBooking(state, { roomId: 'courtyard', guest: 'Demo Guest', city: 'Jaipur', checkIn: dayKey(2), checkOut: dayKey(3), guests: 2, payment: 'Pay at property' });
  assert.equal(remainingRooms(next, 'courtyard', dayKey(2), dayKey(3)), before - 1);
  assert.equal(remainingRooms(next, 'courtyard', dayKey(5), dayKey(6)), state.rooms[0].count);
  assert.equal(next.bookings[0].paymentStatus, 'Due at property');
});

test('the stay offer applies only when its minimum nights and code match', () => {
  const state = seedHotel();
  const short = quote(state, 'terrace', dayKey(8), dayKey(10), 2, 'STAY3');
  const long = quote(state, 'terrace', dayKey(8), dayKey(11), 2, 'STAY3');
  assert.equal(short.discount, 0);
  assert.equal(long.discount, Math.round(long.subtotal * .12));
  assert.equal(nightsBetween(dayKey(8), dayKey(11)), 3);
});

test('booking rejects room capacity and depleted inventory', () => {
  const state = seedHotel();
  assert.throws(() => quote(state, 'courtyard', dayKey(8), dayKey(9), 4), /up to 2 guests/);
  const full = { ...state, rooms: state.rooms.map((room) => room.id === 'terrace' ? { ...room, count: 0 } : room) };
  assert.throws(() => quote(full, 'terrace', dayKey(8), dayKey(9), 2), /No rooms are left/);
});

test('cancelled bookings leave occupancy and booking value', () => {
  const state = seedHotel();
  const before = hotelInsights(state);
  const cancelled = { ...state, bookings: state.bookings.map((booking) => booking.id === 'HH-2401' ? { ...booking, status: 'Cancelled' } : booking) };
  const after = hotelInsights(cancelled);
  assert.equal(after.revenue, before.revenue - 12600);
  assert.equal(after.confirmed, before.confirmed - 1);
});

test('room inventory cannot be reduced below simultaneous reservations', () => {
  const state = seedHotel();
  const next = placeBooking(state, { roomId: 'courtyard', guest: 'Demo Guest', city: 'Jaipur', checkIn: dayKey(2), checkOut: dayKey(3), guests: 2, payment: 'Pay at property' });
  assert.equal(minimumRoomCount(next, 'courtyard'), 2);
});

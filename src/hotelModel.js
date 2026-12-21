export const HOTEL_STORE = 'kriyato.hotel-journey.v1';

export const todayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
export const dayKey = (offset) => {
  const date = new Date(`${todayKey()}T12:00:00`);
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
export const money = (amount) => `₹${Math.round(amount || 0).toLocaleString('en-IN')}`;
export const nightsBetween = (from, to) => {
  if (!from || !to) return 0;
  return Math.round((Date.parse(`${to}T12:00:00`) - Date.parse(`${from}T12:00:00`)) / 86400000);
};

const rooms = [
  { id: 'courtyard', name: 'Courtyard Room', type: 'Heritage room', count: 4, rate: 4200, maxGuests: 2, art: 'courtyard', tag: 'Calm & classic', description: 'A quiet room opening towards the inner courtyard.', amenities: ['King bed', 'Courtyard view', 'Breakfast option'] },
  { id: 'terrace', name: 'Terrace Room', type: 'View room', count: 3, rate: 5600, maxGuests: 3, art: 'terrace', tag: 'Most loved', description: 'Wake up close to the city skyline and golden light.', amenities: ['Private sit-out', 'City view', 'Breakfast option'] },
  { id: 'suite', name: 'Haveli Suite', type: 'Signature suite', count: 2, rate: 8400, maxGuests: 4, art: 'suite', tag: 'For a little more', description: 'Generous space for slow mornings and longer stays.', amenities: ['Separate lounge', 'Heritage details', 'Breakfast option'] },
];

export function seedHotel() {
  return {
    rooms,
    offers: [{ id: 'stay-longer', code: 'STAY3', title: 'Stay a little longer', percent: 12, minNights: 3, active: true }],
    bookings: [
      { id: 'HH-2401', roomId: 'courtyard', guest: 'Sample guest', city: 'Jaipur', checkIn: dayKey(2), checkOut: dayKey(5), guests: 2, nights: 3, subtotal: 12600, discount: 0, total: 12600, payment: 'Pay at property', paymentStatus: 'Due at property', status: 'Confirmed', source: 'Website', sample: true },
      { id: 'HH-2402', roomId: 'terrace', guest: 'Sample guest', city: 'Delhi', checkIn: dayKey(3), checkOut: dayKey(6), guests: 2, nights: 3, subtotal: 16800, discount: 0, total: 16800, payment: 'Simulated UPI', paymentStatus: 'Demo paid', status: 'Confirmed', source: 'Instagram', sample: true },
      { id: 'HH-2403', roomId: 'courtyard', guest: 'Sample guest', city: 'Mumbai', checkIn: dayKey(7), checkOut: dayKey(9), guests: 2, nights: 2, subtotal: 8400, discount: 0, total: 8400, payment: 'Pay at property', paymentStatus: 'Due at property', status: 'Inquiry', source: 'Phone', sample: true },
      { id: 'HH-2404', roomId: 'suite', guest: 'Sample guest', city: 'Pune', checkIn: dayKey(1), checkOut: dayKey(4), guests: 3, nights: 3, subtotal: 25200, discount: 0, total: 25200, payment: 'Pay at property', paymentStatus: 'Due at property', status: 'Checked in', source: 'OTA sample', sample: true },
    ],
    events: [
      { id: 'event-1', type: 'room_view', roomId: 'courtyard', source: 'Instagram', sample: true },
      { id: 'event-2', type: 'date_search', source: 'Instagram', sample: true },
      { id: 'event-3', type: 'room_view', roomId: 'terrace', source: 'Direct', sample: true },
      { id: 'event-4', type: 'date_search', source: 'Direct', sample: true },
      { id: 'event-5', type: 'booking_started', roomId: 'terrace', source: 'Direct', sample: true },
    ],
  };
}

export function overlaps(aStart, aEnd, bStart, bEnd) { return aStart < bEnd && bStart < aEnd; }
export function remainingRooms(state, roomId, checkIn, checkOut) {
  const room = state.rooms.find((item) => item.id === roomId);
  if (!room || !checkIn || !checkOut || nightsBetween(checkIn, checkOut) < 1) return 0;
  const occupied = state.bookings.filter((booking) => booking.roomId === roomId && !['Cancelled', 'Inquiry'].includes(booking.status) && overlaps(checkIn, checkOut, booking.checkIn, booking.checkOut)).length;
  return Math.max(0, room.count - occupied);
}
export function minimumRoomCount(state, roomId) {
  const active = state.bookings.filter((item) => item.roomId === roomId && !['Cancelled', 'Inquiry'].includes(item.status));
  return Math.max(1, ...active.map((booking) => active.filter((item) => item.checkIn <= booking.checkIn && item.checkOut > booking.checkIn).length));
}
export function quote(state, roomId, checkIn, checkOut, guests, code = '') {
  const room = state.rooms.find((item) => item.id === roomId);
  const nights = nightsBetween(checkIn, checkOut);
  if (!room) throw new Error('Choose a room.');
  if (checkIn < todayKey() || nights < 1 || nights > 14) throw new Error('Choose a future stay of 1 to 14 nights.');
  if (guests < 1 || guests > room.maxGuests) throw new Error(`This room allows up to ${room.maxGuests} guests.`);
  if (remainingRooms(state, roomId, checkIn, checkOut) < 1) throw new Error('No rooms are left for these dates. Try another room or date.');
  const subtotal = nights * room.rate;
  const offer = state.offers.find((item) => item.active && item.code === code.trim().toUpperCase() && nights >= item.minNights);
  const discount = offer ? Math.round(subtotal * offer.percent / 100) : 0;
  return { room, nights, subtotal, discount, total: subtotal - discount, offer };
}
export function placeBooking(state, details) {
  if (!details.guest?.trim() || !details.city?.trim()) throw new Error('Enter a sample guest name and city.');
  if (!['Pay at property', 'Simulated UPI', 'Simulated card'].includes(details.payment)) throw new Error('Choose a payment preview.');
  const price = quote(state, details.roomId, details.checkIn, details.checkOut, Number(details.guests), details.code || '');
  const booking = { id: `HH-${String(Date.now()).slice(-6)}`, roomId: details.roomId, guest: details.guest.trim().slice(0, 50), city: details.city.trim().slice(0, 50), checkIn: details.checkIn, checkOut: details.checkOut, guests: Number(details.guests), nights: price.nights, subtotal: price.subtotal, discount: price.discount, total: price.total, payment: details.payment, paymentStatus: details.payment === 'Pay at property' ? 'Due at property' : 'Demo paid', status: 'Confirmed', source: 'Website demo', sample: true };
  return { ...state, bookings: [booking, ...state.bookings], events: [...state.events, { id: `event-${Date.now()}`, type: 'booking_placed', roomId: details.roomId, source: 'Website demo', sample: true }] };
}
export function hotelInsights(state) {
  const confirmed = state.bookings.filter((item) => !['Cancelled', 'Inquiry'].includes(item.status));
  const revenue = confirmed.reduce((sum, item) => sum + item.total, 0);
  const availableRoomNights = state.rooms.reduce((sum, room) => sum + room.count * 7, 0);
  const bookedRoomNights = state.rooms.reduce((sum, room) => sum + Array.from({ length: 7 }, (_, offset) => dayKey(offset)).reduce((count, day) => count + state.bookings.filter((item) => item.roomId === room.id && !['Cancelled', 'Inquiry'].includes(item.status) && item.checkIn <= day && item.checkOut > day).length, 0), 0);
  return { revenue, confirmed: confirmed.length, occupancy: availableRoomNights ? Math.round(bookedRoomNights / availableRoomNights * 100) : 0, roomViews: state.events.filter((item) => item.type === 'room_view').length, searches: state.events.filter((item) => item.type === 'date_search').length, starts: state.events.filter((item) => item.type === 'booking_started').length };
}

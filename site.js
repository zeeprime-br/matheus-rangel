// Preencha somente com o número oficial confirmado, no formato 55 + DDD + número.
const whatsappNumber = '551152427832';
const whatsappMessage = 'Olá! Gostaria de agendar uma consulta com o Dr. Matheus';
const booking = document.querySelector('#booking');
let bookingTrigger;
let bookingPending = false;
let cancelBookingAttempt;
function invalidateBookingAttempt() {
  cancelBookingAttempt?.();
  cancelBookingAttempt = undefined;
  bookingPending = false;
}
// Leaving cancels contact intent, even when the page is not cached.
window.addEventListener('pagehide', invalidateBookingAttempt);
window.addEventListener('pageshow', event => {
  if (event.persisted) invalidateBookingAttempt();
});
document.querySelectorAll('[data-book]').forEach(button => {
  button.addEventListener('click', () => {
    if (bookingPending) return;
    if (/^55\d{10,11}$/.test(whatsappNumber)) {
      bookingPending = true;
      const contactUrl = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(whatsappMessage);
      let settled = false;
      let fallback;
      cancelBookingAttempt = () => {
        settled = true;
        window.clearTimeout(fallback);
      };
      const openWhatsapp = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(fallback);
        window.location.assign(contactUrl);
      };
      // Own timer remains effective even if the tag is blocked or never calls back.
      fallback = window.setTimeout(openWhatsapp, 1200);
      try {
        if (window.location.hostname !== 'drmatheusdomiciliar.com.br' ||
            typeof window.trackWhatsappConversion !== 'function' ||
            !window.trackWhatsappConversion(openWhatsapp)) openWhatsapp();
      } catch (_) {
        openWhatsapp();
      }
      return;
    }
    bookingTrigger = button;
    booking?.showModal();
  });
});
if (booking) {
  booking.addEventListener('close', () => bookingTrigger?.focus());
  booking.addEventListener('click', event => {
    if (event.target === booking) {
      const rect = booking.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) booking.close();
    }
  });
}

// Turismo Booking - Frontend JavaScript (no backend)

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
document.querySelectorAll('#mobileMenu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Search form mock handling
const searchForm = document.getElementById('searchForm');
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const destination = document.getElementById('destination').value;
  const departure = document.getElementById('departureDate').value;
  const returnDate = document.getElementById('returnDate').value;
  const travelers = document.getElementById('travelers').value;

  if (!destination || !departure) {
    alert('الرجاء إدخال الوجهة وتاريخ الذهاب على الأقل.');
    return;
  }

  alert(`تم البحث عن رحلات إلى ${destination} من تاريخ ${departure}${returnDate ? ' إلى ' + returnDate : ''} لعدد ${travelers}.`);
});

// Booking Modal logic
const bookingModal = document.getElementById('bookingModal');
const modalDestination = document.getElementById('modalDestination');
const modalPrice = document.getElementById('modalPrice');
const modalDate = document.getElementById('modalDate');
const modalTravelers = document.getElementById('modalTravelers');

function openBookingModal(city, price) {
  modalDestination.textContent = city;
  modalPrice.textContent = 'ابتداءً من $' + price;
  modalDate.textContent = document.getElementById('departureDate').value || 'لم يتم تحديده';
  modalTravelers.textContent = document.getElementById('travelers').value || '1 مسافر';

  bookingModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  bookingModal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Close modal when clicking outside content (on the backdrop)
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal.querySelector('.absolute.inset-0')) {
    closeBookingModal();
  }
});

// Confirm booking mock
function confirmBooking() {
  alert('تم تأكيد الحجز بنجاح! سيتم إرسال تفاصيل التذكرة إلى بريدك الإلكتروني.');
  closeBookingModal();
}

// Set min date for departure/return inputs to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('departureDate').min = today;
document.getElementById('returnDate').min = today;

// Update return min date when departure changes
document.getElementById('departureDate').addEventListener('change', (e) => {
  document.getElementById('returnDate').min = e.target.value;
});

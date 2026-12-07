// ========================================
// Turismo Booking - script.js
// التحقق من النماذج، رسائل الأخطاء، وعرض البيانات ديناميكياً
// ========================================

// --------- عناصر الصفحة ----------
const searchForm = document.getElementById('searchForm');
const destinationInput = document.getElementById('destination');
const departureDateInput = document.getElementById('departureDate');
const returnDateInput = document.getElementById('returnDate');
const travelersSelect = document.getElementById('travelers');
const searchBtn = document.getElementById('searchBtn');
const messageContainer = document.getElementById('messageContainer');
const searchResults = document.getElementById('searchResults');
const destinationsList = document.getElementById('destinationsList');

// عناصر التحقق من الحقول
const errorSpans = {
  destination: document.getElementById('destError'),
  departure: document.getElementById('dateError'),
  return: document.getElementById('returnError'),
  travelers: document.getElementById('travelersError')
};

// عناصر النموذج المنبثق
const bookingModal = document.getElementById('bookingModal');
const modalDestination = document.getElementById('modalDestination');
const modalPrice = document.getElementById('modalPrice');
const modalDate = document.getElementById('modalDate');
const modalTravelers = document.getElementById('modalTravelers');

// --------- البيانات الأولية للوجهات ----------
const destinations = [
  { city: 'إسطنبول', price: 450, country: 'تركيا', image: 'https://images.unsplash.com/photo-1529851676157-8e7e074e49a9?w=800&q=80&auto=format&fit=crop', rating: '★★★★☆', desc: 'عاصمة التاريخ والثقافة، تجمع بين الشرق والغرب.' },
  { city: 'باريس', price: 680, country: 'فرنسا', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80&auto=format&fit=crop', rating: '★★★★★', desc: 'مدينة الأنوار والحب، موطن برج إيفل ومتحف اللوفر.' },
  { city: 'دبي', price: 520, country: 'الإمارات', image: 'https://images.unsplash.com/photo-1512453979769-396878446950?w=800&q=80&auto=format&fit=crop', rating: '★★★★☆', desc: 'face moderne و ناطحات سحاب وتجارب تسوق لا تُنسى.' },
  { city: 'لندن', price: 720, country: 'بريطانيا', image: 'https://images.unsplash.com/photo-1513597692020-366058833902?w=800&q=80&auto=format&fit=crop', rating: '★★★★☆', desc: 'عاصمة المملكة المتحدة ومعالمها التاريخية الشهيرة.' },
  { city: 'القاهرة', price: 380, country: 'مصر', image: 'https://images.unsplash.com/photo-1588823920211-9190e30a0079?w=800&q=80&auto=format&fit=crop', rating: '★★★☆☆', desc: 'عاصمة مصر وأبواهر الأهرامات وحضارة الفراعنة.' },
  { city: 'ملبورن', price: 890, country: 'أستراليا', image: 'https://images.unsplash.com/photo-1541043031528-e800018882ba?w=800&q=80&auto=format&fit=crop', rating: '★★★★★', desc: 'مدينة الثقافة والفنون في قارة أستراليا.' }
];

// --------- تهيئة التاريخ الأدنى ----------
const today = new Date().toISOString().split('T')[0];
departureDateInput.min = today;
returnDateInput.min = today;

// عندما يتغير تاريخ الذهاب، حدّد أدنى تاريخ للعودة
departureDateInput.addEventListener('change', (e) => {
  returnDateInput.min = e.target.value;
  if (returnDateInput.value && returnDateInput.value < e.target.value) {
    returnDateInput.value = '';
  }
});

// --------- إظهار رسالة تنبيه ----------
function showAlert(text, type = 'error') {
  messageContainer.innerHTML = `
    <div class="alert alert-${type} show" role="alert">
      <span class="alert-icon">${type === 'error' ? '⚠️' : '✅'}</span>
      <span>${text}</span>
    </div>
  `;
  setTimeout(() => {
    const alert = messageContainer.querySelector('.alert');
    if (alert) alert.remove();
  }, 5000);
}

// --------- التحقق من صحة النموذج ----------
function validateForm() {
  let isValid = true;

  // إعادة تعيين الأخطاء
  Object.values(errorSpans).forEach(span => span.style.display = 'none');
  [destinationInput, departureDateInput, returnDateInput, travelersSelect].forEach(input => {
    input.style.borderColor = '';
  });

  // التحقق من الوجهة
  if (!destinationInput.value.trim()) {
    showFieldError(destinationInput, errorSpans.destination, 'الرجاء إدخال الوجهة');
    isValid = false;
  }

  // التحقق من تاريخ الذهاب
  if (!departureDateInput.value) {
    showFieldError(departureDateInput, errorSpans.departure, 'الرجاء اختيار تاريخ الذهاب');
    isValid = false;
  }

  // التحقق من تاريخ العودة
  if (!returnDateInput.value) {
    showFieldError(returnDateInput, errorSpans.return, 'الرجاء اختيار تاريخ العودة');
    isValid = false;
  } else if (returnDateInput.value < departureDateInput.value) {
    showFieldError(returnDateInput, errorSpans.return, 'تاريخ العودة يجب أن يكون بعد تاريخ الذهاب');
    isValid = false;
  }

  // التحقق من عدد المسافرين
  if (!travelersSelect.value) {
    showFieldError(travelersSelect, errorSpans.travelers, 'الرجاء تحديد عدد المسافرين');
    isValid = false;
  }

  return isValid;
}

function showFieldError(input, errorSpan, message) {
  input.style.borderColor = 'var(--error-color)';
  errorSpan.textContent = message;
  errorSpan.style.display = 'block';
  input.focus();
}

// --------- البحث عن الوجهات ----------
function searchDestinations(query) {
  const term = query.toLowerCase().trim();
  return destinations.filter(d => d.city.toLowerCase().includes(term) || d.country.toLowerCase().includes(term));
}

// --------- عرض نتائج البحث ----------
function displayResults(results) {
  if (results.length === 0) {
    searchResults.style.display = 'none';
    showAlert('لا توجد نتائج بحث مطابقة للوجهة التي أدخلتها. يرجى محاولة مدينة أخرى.', 'error');
    return;
  }

  searchResults.innerHTML = results.map(dest => `
    <div class="destination-card" data-city="${dest.city}" data-price="${dest.price}">
      <div class="destination-image-container">
        <img src="${dest.image}" class="destination-image" alt="${dest.city}">
        <div class="destination-badge">${dest.country}</div>
        <div class="destination-price">from $${dest.price}</div>
      </div>
      <div class="destination-content">
        <h3 class="destination-title">${dest.city}</h3>
        <p class="destination-desc">${dest.desc}</p>
        <div class="destination-footer">
          <div class="rating-stars">${dest.rating}</div>
          <button class="btn-destination" onclick="openBookingModal('${dest.city}', ${dest.price})">احجز الآن</button>
        </div>
      </div>
    </div>
  `).join('');

  searchResults.style.display = 'grid';
  showAlert(`تم العثور على ${results.length} نتيجة بحث`, 'success');
}

// --------- معالجة إرسال نموذج البحث ----------
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  const query = destinationInput.value;
  const results = searchDestinations(query);
  displayResults(results);

  // تمرير إلى نتائج البحث
  searchResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// --------- فتح نموذج الحجز ----------
function openBookingModal(city, price) {
  modalDestination.textContent = city;
  modalPrice.textContent = 'ابتداءً من $' + price;
  modalDate.textContent = departureDateInput.value || 'لم يتم تحديده';
  modalTravelers.textContent = travelersSelect.options[travelersSelect.selectedIndex].text || '1 مسافر';

  bookingModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// --------- إغلاق نموذج الحجز ----------
function closeBookingModal() {
  bookingModal.classList.remove('open');
  document.body.style.overflow = '';
}

// إغلاق النموذج عند الضغط على الخلفية
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) {
    closeBookingModal();
  }
});

// --------- تأكيد الحجز ----------
function confirmBooking() {
  if (!departureDateInput.value || !travelersSelect.value) {
    showAlert('الرجاء إكمال بيانات البحث أولاً قبل تأكيد الحجز', 'error');
    return;
  }
  alert('تم تأكيد الحجز بنجاح! سيتم إرسال تفاصيل التذكرة إلى بريدك الإلكتروني.');
  closeBookingModal();
}

// --------- قائمة الهواتف ----------
function toggleMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  const btn = document.getElementById('mobileMenuBtn');
  const isActive = navLinks.classList.toggle('active');
  btn.setAttribute('aria-expanded', isActive);
  btn.textContent = isActive ? '✕' : '☰';
}

// إغلاق القائمة عند اختيار رابط
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('active');
    document.getElementById('mobileMenuBtn').textContent = '☰';
  });
});

// --------- عرض جميع الوجهات عند تحميل الصفحة ----------
window.addEventListener('DOMContentLoaded', () => {
  // عرض الوجهات الافتراضية في قسم الوجهات
  renderAllDestinations();
});

function renderAllDestinations() {
  destinationsList.innerHTML = destinations.map(dest => `
    <div class="destination-card" data-city="${dest.city}" data-price="${dest.price}">
      <div class="destination-image-container">
        <img src="${dest.image}" class="destination-image" alt="${dest.city}">
        <div class="destination-badge">${dest.country}</div>
        <div class="destination-price">from $${dest.price}</div>
      </div>
      <div class="destination-content">
        <h3 class="destination-title">${dest.city}</h3>
        <p class="destination-desc">${dest.desc}</p>
        <div class="destination-footer">
          <div class="rating-stars">${dest.rating}</div>
          <button class="btn-destination" onclick="openBookingModal('${dest.city}', ${dest.price})">احجز الآن</button>
        </div>
      </div>
    </div>
  `).join('');
}

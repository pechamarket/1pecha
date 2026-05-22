/* ===================================
   일등폐차 - Interactive Logic
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    /* ===== Header scroll effect ===== */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });

    /* ===== Mobile hamburger ===== */
    const hamburger = document.getElementById('hamburger-btn');
    const mobileNav = document.getElementById('mobile-nav');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
        });
    }

    // Close mobile nav when link clicked
    document.querySelectorAll('.mobile-nav-link, .mobile-nav-phone').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.remove('open'));
    });

    /* ===== Smooth anchor scroll ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });

    /* ===== Intersection Observer - Reveal & Counter ===== */
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    // Elements to reveal on scroll
    const revealTargets = [
      '.why-card', '.service-card', '.process-step',
      '.faq-item', '.stat-item', '.section-header'
    ];
    
    revealTargets.forEach(sel => {
      document.querySelectorAll(sel).forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(i % 3) * 0.1}s`;
        revealObserver.observe(el);
      });
    });

    // Observe stat counters
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      counterObserver.observe(el);
    });
});

/* ===== FAQ accordion ===== */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  
  // Close others
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  
  if (!isOpen) item.classList.add('open');
}

/* ===== Modal ===== */
function openPrivacy() {
  const overlay = document.getElementById('privacy-modal-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePrivacy() {
  const overlay = document.getElementById('privacy-modal-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Close with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePrivacy();
});

/* ===== Toast notification ===== */
function showToast(msg) {
  const toast = document.getElementById('toast-msg');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ===== Form submissions ===== */
function submitConsult(e) {
  e.preventDefault();
  const car = document.getElementById('car-number-input').value.trim();
  const phone = document.getElementById('phone-input').value.trim();
  const agree = document.getElementById('agree-checkbox').checked;

  if (!car) { showToast('차량번호를 입력해 주세요.'); return; }
  if (!phone || phone.length < 10) { showToast('연락처를 정확히 입력해 주세요.'); return; }
  if (!agree) { showToast('개인정보 수집 이용에 동의해 주세요.'); return; }

  // ===== TELEGRAM NOTIFICATION =====
  const botToken = '8602319567:AAG8VPaq0Ia0DsRAPe5fyCKXo6yzA40kSm0';
  const chatId = '8781562240';
  const message = `🔔 [일등폐차 새로운 상담 신청]\n🚘 차량번호: ${car}\n📱 연락처: ${phone}\n🌐 출처: pecha.pics`;
  
  const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`;

  fetch(telegramUrl)
    .then(response => {
      if (response.ok) {
        showToast('✅ 상담 신청이 완료되었습니다! 신속하게 연락드리겠습니다.');
        e.target.reset();
      } else {
        showToast('알림 전송 중 문제가 발생했습니다.');
      }
    })
    .catch(error => {
      console.error('Telegram Error:', error);
      showToast('네트워크 오류가 발생했습니다.');
    });
}

function submitStickyConsult(e) {
  e.preventDefault();
  const car = document.getElementById('sticky-car-input').value.trim();
  const phone = document.getElementById('sticky-phone-input').value.trim();
  const agree = document.getElementById('sticky-agree-checkbox').checked;

  if (!car) { showToast('차량번호를 입력해 주세요.'); return; }
  if (!phone || phone.length < 10) { showToast('연락처를 정확히 입력해 주세요.'); return; }
  if (!agree) { showToast('개인정보 수집 이용에 동의해 주세요.'); return; }

  // ===== TELEGRAM NOTIFICATION =====
  const botToken = '8602319567:AAG8VPaq0Ia0DsRAPe5fyCKXo6yzA40kSm0';
  const chatId = '8781562240';
  const message = `🔔 [일등폐차 새로운 상담 신청]\n🚘 차량번호: ${car}\n📱 연락처: ${phone}\n🌐 출처: pecha.pics (하단바)`;
  
  const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`;

  fetch(telegramUrl)
    .then(response => {
      if (response.ok) {
        showToast('✅ 상담 신청 완료! 곧 연락드리겠습니다.');
        e.target.reset();
      } else {
        showToast('알림 전송 중 문제가 발생했습니다.');
      }
    })
    .catch(error => {
      console.error('Telegram Error:', error);
      showToast('네트워크 오류가 발생했습니다.');
    });
}

/* ===== Counter animation ===== */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString('ko-KR');
    
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ===== Phone number input formatting ===== */
function formatPhone(input) {
  const val = input.value.replace(/\D/g, '');
  input.value = val.slice(0, 11);
}

document.addEventListener('input', (e) => {
    if (e.target.id === 'phone-input' || e.target.id === 'sticky-phone-input') {
        formatPhone(e.target);
    }
});

/**
 * BDRIS Redesign — Interactive Accessibility, Tabs, Mobile Drawer & Form Helper
 */
(function () {
  const html = document.documentElement;
  const body = document.body;

  // Initialize Lucide Icons
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // 1. Font Size Controls (A- / A / A+)
  const fontBtns = document.querySelectorAll('[data-font-set]');
  fontBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const scale = btn.getAttribute('data-font-set');
      if (scale === 'md') {
        html.removeAttribute('data-font-scale');
      } else {
        html.setAttribute('data-font-scale', scale);
      }
      fontBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });

  // 2. Reduced Transparency / Solid Mode Toggle (Light Mode Only)
  const solidBtn = document.getElementById('toggle-solid');
  const savedSolid = localStorage.getItem('bdris-solid-mode') === 'true';
  if (savedSolid) {
    body.classList.add('reduced-transparency');
    if (solidBtn) solidBtn.setAttribute('aria-pressed', 'true');
  }
  if (solidBtn) {
    solidBtn.addEventListener('click', () => {
      const isSolid = body.classList.toggle('reduced-transparency');
      solidBtn.setAttribute('aria-pressed', String(isSolid));
      localStorage.setItem('bdris-solid-mode', String(isSolid));
    });
  }

  // 3. Reading / Screen-Reader Focus Guide Toggle
  const guideBtn = document.getElementById('toggle-guide');
  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      const active = body.classList.toggle('reading-guide');
      guideBtn.setAttribute('aria-pressed', String(active));
    });
  }

  // 4. Mobile Drawer & Accordion
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const siteHeader = document.querySelector('.site-header');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
      if (siteHeader) siteHeader.classList.toggle('has-drawer-open', open);
    });
  }

  document.querySelectorAll('.mobile-accordion__trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const open = panel.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
    });
  });

  // 5. Service Category Tabs (Birth vs Death)
  const tabBtns = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab-target');
      tabBtns.forEach((b) => {
        const match = b === btn;
        b.classList.toggle('is-active', match);
        b.setAttribute('aria-selected', String(match));
      });
      tabPanels.forEach((panel) => {
        const show = panel.getAttribute('data-tab-panel') === target;
        panel.hidden = !show;
      });
    });
  });

  // 6. Quick Verify Demo Feedback
  const verifyForm = document.getElementById('quick-verify-form');
  const verifyOutput = document.getElementById('quick-verify-result');
  if (verifyForm && verifyOutput) {
    verifyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const idVal = document.getElementById('verify-id')?.value.trim();
      if (!idVal) {
        verifyOutput.textContent = 'অনুগ্রহ করে আবেদন নম্বর বা ১৭ ডিজিটের জন্ম নিবন্ধন নম্বর লিখুন।';
        verifyOutput.style.color = 'var(--gov-red)';
      } else {
        verifyOutput.textContent = `নম্বর "${idVal}" যাচাইয়ের জন্য প্রস্তুত — পূর্ণাঙ্গ ফলাফল দেখতে যাচাই পোর্টালে যান।`;
        verifyOutput.style.color = 'var(--gov-green)';
      }
    });
  }

  // 7. Inner Page: Age-based Document & Fee Calculator
  const ageBtns = document.querySelectorAll('[data-age-tier]');
  const feeDisplay = document.getElementById('dynamic-fee');
  const docsDisplay = document.getElementById('dynamic-docs');
  const ageConfigs = {
    '0-45d': {
      fee: '০ টাকা (সম্পূর্ণ বিনামূল্যে)',
      docs: [
        'হাসপাতাল/ক্লিনিকের ছাড়পত্র বা বার্থ অ্যাটেনডেন্টের প্রত্যয়ন',
        'স্থায়ী ঠিকানার প্রমাণ (কর রসিদ বা পিতা-মাতার NID/পাসপোর্ট)',
        'পিতা ও মাতার জন্ম নিবন্ধন নম্বর (অনলাইন)'
      ]
    },
    '45d-5y': {
      fee: '২৫ টাকা',
      docs: [
        'হাসপাতালের ছাড়পত্র / জন্ম প্রমাণপত্র',
        'ইপিআই (EPI) টিকা কার্ডের ফটোকপি বা স্বাস্থ্যকর্মীর প্রত্যয়ন',
        'স্থায়ী ঠিকানার প্রমাণ ও পিতা-মাতার জন্ম নিবন্ধন নম্বর'
      ]
    },
    '5y+': {
      fee: '৫০ টাকা',
      docs: [
        'চিকিৎসকের বয়স প্রত্যয়নপত্র অথবা PEC/JSC/SSC সনদ',
        'স্থায়ী ঠিকানার প্রমাণ (বাড়ির কর রসিদ বা খতিয়ান/দলিল)',
        '২০১৩ পরবর্তী জন্ম হলে পিতা-মাতার জন্ম নিবন্ধন নম্বর'
      ]
    }
  };

  ageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tier = btn.getAttribute('data-age-tier');
      const cfg = ageConfigs[tier];
      if (!cfg) return;
      ageBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (feeDisplay) feeDisplay.textContent = cfg.fee;
      if (docsDisplay) {
        const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="check-icon" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/></svg>';
        docsDisplay.innerHTML = cfg.docs
          .map((d) => `<li>${checkSvg}<span>${d}</span></li>`)
          .join('');
      }
    });
  });

  // 8. Radio Card Visual Selection
  document.querySelectorAll('.radio-card input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const groupName = radio.getAttribute('name');
      document.querySelectorAll(`.radio-card input[name="${groupName}"]`).forEach((r) => {
        r.closest('.radio-card').classList.toggle('is-selected', r.checked);
      });
    });
  });

  // 9. Graceful Toast Feedback for Prototype-Only Anchor Links
  const toastEl = document.getElementById('proto-toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3200);
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const targetId = link.getAttribute('href').slice(1);
    if (!targetId || document.getElementById(targetId)) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const label = (link.querySelector('.tile__title, .law-item__left')?.textContent || link.textContent || 'এই সেবা').trim();
      showToast(`"${label}" একটি ডিজাইন প্রোটোটাইপ। মূল সেবা bdris.gov.bd-এ পাওয়া যাবে।`);
    });
  });
})();

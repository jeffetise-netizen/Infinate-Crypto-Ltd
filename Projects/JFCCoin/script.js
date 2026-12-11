document.addEventListener('DOMContentLoaded', () => {
  const REFERENCE_PRICE_USD = 0.25;
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const usdInput = document.getElementById('usdInput');
  const jfcInput = document.getElementById('jfcInput');
  if (usdInput && jfcInput) {
    usdInput.addEventListener('input', () => {
      const usd = parseFloat(usdInput.value);
      jfcInput.value = Number.isFinite(usd) && usd >= 0 ? (usd / REFERENCE_PRICE_USD).toFixed(2) : '';
    });
    jfcInput.addEventListener('input', () => {
      const jfc = parseFloat(jfcInput.value);
      usdInput.value = Number.isFinite(jfc) && jfc >= 0 ? (jfc * REFERENCE_PRICE_USD).toFixed(2) : '';
    });
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const usd = parseFloat(btn.getAttribute('data-usd'));
        if (Number.isFinite(usd)) {
          usdInput.value = usd;
          jfcInput.value = (usd / REFERENCE_PRICE_USD).toFixed(2);
        }
      });
    });
  }

  const copyBtn = document.getElementById('copyContractBtn');
  const contractEl = document.getElementById('contractAddress');
  const copyStatus = document.getElementById('copyStatus');
  if (copyBtn && contractEl && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const text = contractEl.textContent.trim();
      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (err) {
          copied = false;
        }
      }
      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch (err) {
          copied = false;
        }
        document.body.removeChild(helper);
      }
      copyStatus.textContent = copied ? 'Contract address copied to clipboard.' : 'Copy failed — please select and copy manually.';
      setTimeout(() => { copyStatus.textContent = ''; }, 3000);
    });
  }

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
});
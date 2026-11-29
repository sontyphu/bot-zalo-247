const menu = document.querySelector('.menu');
const navLinks = [...document.querySelectorAll('.side-links a')];

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

for (const link of navLinks) {
  link.addEventListener('click', () => setMenu(false));
}

// Link cũ dạng "#bai-3" của bản một trang: chuyển sang trang mới tương ứng.
const MOC_CU = {
  'bai-0': 'cai-dat', 'bai-1': 'cai-dat', 'bai-2': 'chuan-bi', 'bai-3': 'len-mang', 'bai-4': 'len-mang',
  'bai-5': 'dung-hang-ngay', 'bai-6': 'dung-hang-ngay', 'bai-7': 'day-bot', 'bai-8': 'dung-hang-ngay', 'bai-9': 'dung-hang-ngay',
  'bai-10': 'dung-hang-ngay', 'dung-hang-ngay': 'dung-hang-ngay', 'tiep-tuc': 'dung-hang-ngay', 'lo-trinh': '',
};
const neo = location.hash.slice(1);
if (neo && !document.getElementById(neo) && neo in MOC_CU) {
  const goc = document.querySelector('link[rel=stylesheet]').href.replace(/assets\/.*$/, '');
  const dich = new URL(goc + (MOC_CU[neo] ? MOC_CU[neo] + '/' : ''));
  const dangO = location.pathname.replace(/index\.html$/, '');
  if (dich.pathname !== dangO) location.replace(dich.href);
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.setAttribute('aria-live', 'polite');
  button.addEventListener('click', async () => {
    const command = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(command.textContent);
      button.textContent = 'Đã sao chép';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(command);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Đã chọn. Nhấn Ctrl+C';
    }
  });
}

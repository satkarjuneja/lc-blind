const SELECTOR = [
  '[class*="text-difficulty-easy"]',
  '[class*="text-difficulty-medium"]',
  '[class*="text-difficulty-hard"]',
  '[class*="text-sd-easy"]',
  '[class*="text-sd-medium"]',
  '[class*="text-sd-hard"]',
  '[class*="text-lc-yellow-60"]',
  '[class*="text-lc-green"]',
  '[class*="text-lc-red"]'
].join(', ');

const hide = () => {
  document.querySelectorAll(SELECTOR).forEach(el => el.remove());
};

const observer = new MutationObserver(hide);
observer.observe(document.body, { childList: true, subtree: true });

hide();
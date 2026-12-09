(() => {
  'use strict';
  const trigger = document.getElementById('wechat-contact');
  const dialog = document.getElementById('wechat-dialog');
  if (!trigger || !dialog || typeof dialog.showModal !== 'function') return;
  trigger.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
  });
  document.getElementById('wechat-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
})();

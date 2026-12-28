// 2026-12-28: 問い合わせフォーム。送れた時はお礼の頁へ進み、送れなかった時はその場で知らせる。
// このスクリプトが動かない環境では、フォームはふつうの送信（POST → redirect 先のお礼の頁）になる。
(() => {
  const form = document.getElementById('contact-form');
  const error = document.getElementById('form-error');
  if (!form || !error || !window.fetch || !window.AbortController) return;
  const button = form.querySelector('button[type="submit"]');
  const label = button.innerHTML;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = '送信中…';
    error.hidden = true;
    const control = new AbortController();
    const timer = setTimeout(() => control.abort(), 30000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: control.signal,
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || response.status);
      window.location.href = 'thanks.html';
    } catch (reason) {
      error.hidden = false;
      button.disabled = false;
      button.innerHTML = label;
    } finally {
      clearTimeout(timer);
    }
  });
})();

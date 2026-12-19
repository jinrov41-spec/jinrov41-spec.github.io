const button = document.getElementById('copy-prompt');
const prompt = document.getElementById('prompt-text');
const status = document.getElementById('copy-status');
if (button && prompt && status && navigator.clipboard?.writeText) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent.trim());
      status.textContent = '문장을 복사했어요.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges(); selection.addRange(range);
        status.textContent = '자동 복사가 안 돼요. 선택된 문장을 직접 복사해 주세요.';
      } else {
        status.textContent = '자동 복사가 안 돼요. 위 문장을 선택해 복사해 주세요.';
      }
    }
  });
}

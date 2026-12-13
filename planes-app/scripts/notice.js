'use strict';

// Modal window built on the native <dialog> element
const noticeDialog = document.querySelector('#notice');
const noticeTitle = noticeDialog.querySelector('.notice__title');
const noticeBody = noticeDialog.querySelector('.notice__body');

function showNotice(kind, title, lines) {
  noticeDialog.dataset.kind = kind; // "error" or "success" - used in CSS
  noticeTitle.textContent = title;
  noticeBody.replaceChildren(
    ...lines.map((line) => {
      const item = document.createElement('li');
      item.textContent = line;
      return item;
    })
  );
  noticeDialog.showModal();

  // resolves when the user closes the window (button, Esc or click on the backdrop)
  return new Promise((resolve) => {
    noticeDialog.addEventListener('close', resolve, { once: true });
  });
}

noticeDialog.addEventListener('click', (event) => {
  if (event.target === noticeDialog) {
    noticeDialog.close();
  }
});

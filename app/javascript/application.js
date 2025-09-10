import "@hotwired/turbo-rails"
import "controllers"
import "channels"

import "jquery"
import "semantic-ui"
import "bootstrap"

window.$ = window.jQuery = globalThis.$ || globalThis.jQuery;

function initializeDropdowns() {
  $('.ui.dropdown').dropdown();
}

function initializeToasts() {
  const toastElList = Array.from(document.querySelectorAll('.toast'));
  toastElList.forEach((toastEl) => {
    const toast = new bootstrap.Toast(toastEl);
    toast.show();

    toastEl.addEventListener('hidden.bs.toast', () => {
      toastEl.remove();
    });
  });
}

document.addEventListener('turbo:before-render', () => {
  const toastContainer = document.querySelector('.toast-container');
  if (toastContainer) {
    toastContainer.remove();
  }
});

function initializeChatUI() {
  const chatMessages = document.getElementById("chat-messages");
  if (!chatMessages) return;

  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  scrollToBottom();

  const form = document.getElementById("new-message-form");
  if (!form) return;

  const input = form.querySelector("input[type='text']");
  if (!input) return;

  form.addEventListener("submit", function (e) {
    const message = input.value.trim();
    if (message === "") {
      e.preventDefault();
      return;
    }
  });

  document.addEventListener('turbo:submit-end', (event) => {
    if (event.target === form && !event.detail.success) return;
    input.value = "";
    scrollToBottom();
  });

  const observer = new MutationObserver(scrollToBottom);
  observer.observe(chatMessages, { childList: true, subtree: true });
}

function initializeAll() {
  initializeDropdowns();
  initializeToasts();
  initializeChatUI();
}

document.addEventListener('turbo:load', initializeAll);
document.addEventListener('DOMContentLoaded', initializeAll);

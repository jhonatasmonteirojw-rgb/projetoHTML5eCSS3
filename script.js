// ======== MENU RESPONSIVO =========
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// ======== FEEDBACK (TOASTS & MODALS) =========
function showToast(msg, duration = 3000) {
  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, duration);
}

function showModal(title, msg) {
  const modal = document.createElement('div');
  modal.className = 'modal show';
  modal.innerHTML = `
    <div class="modal-content">
      <h3>${title}</h3>
      <p>${msg}</p>
      <button class="btn btn-primary" onclick="this.closest('.modal').remove()">Fechar</button>
    </div>`;
  document.body.appendChild(modal);
}


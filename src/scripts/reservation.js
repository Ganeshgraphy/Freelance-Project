export function initReservation() {
  const modalOverlay = document.getElementById('reservationModal');
  const openBtns = document.querySelectorAll('.open-reservation-btn');
  const closeBtn = document.getElementById('closeReservationBtn');
  const form = document.getElementById('reservationForm');
  const confirmationBlock = document.getElementById('reservationConfirmation');

  if (!modalOverlay) return;

  const openModal = () => {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (confirmationBlock) confirmationBlock.style.display = 'none';
    if (form) form.style.display = 'block';
  };

  openBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  }));

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const guestName = document.getElementById('resName').value || 'Guest';
      const guestCount = document.getElementById('resGuests').value || '2';
      const resDate = document.getElementById('resDate').value || 'Today';
      const resTime = document.getElementById('resTime').value || '7:30 PM';
      const seating = document.getElementById('resSeating').value || 'Indoor';

      const refCode = 'CR-' + Math.floor(1000 + Math.random() * 9000);

      form.style.display = 'none';
      if (confirmationBlock) {
        confirmationBlock.innerHTML = `
          <div style="text-align: center; padding: 1rem 0;">
            <div style="width: 60px; height: 60px; background: var(--accent-terracotta); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; margin: 0 auto 1.5rem auto;">✓</div>
            <h3 style="font-family: var(--font-heading); font-size: 1.8rem; margin-bottom: 0.5rem; color: var(--bg-primary);">Table Reserved Successfully!</h3>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Thank you, <strong>${guestName}</strong>. We look forward to welcoming you at Cafe Resto.</p>
            <div style="background: rgba(198, 93, 58, 0.08); padding: 1.25rem; border-radius: var(--radius-md); text-align: left; margin-bottom: 1.5rem; border: 1px solid var(--border-light);">
              <p style="font-size: 0.9rem; margin-bottom: 0.3rem; color: var(--bg-primary);"><strong>Booking Reference:</strong> <span style="color: var(--accent-terracotta); font-weight: 700;">${refCode}</span></p>
              <p style="font-size: 0.9rem; margin-bottom: 0.3rem; color: var(--bg-primary);"><strong>Date & Time:</strong> ${resDate} at ${resTime}</p>
              <p style="font-size: 0.9rem; margin-bottom: 0.3rem; color: var(--bg-primary);"><strong>Party Size:</strong> ${guestCount} Guests (${seating})</p>
            </div>
            <button id="closeConfirmBtn" class="btn btn-primary" style="width: 100%;">Done</button>
          </div>
        `;
        confirmationBlock.style.display = 'block';

        const doneBtn = document.getElementById('closeConfirmBtn');
        if (doneBtn) doneBtn.addEventListener('click', closeModal);
      }
    });
  }
}

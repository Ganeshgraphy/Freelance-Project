export function initReviewsSlider() {
  const track = document.getElementById('reviewsTrack');
  const slides = document.querySelectorAll('.review-slide');
  const prevBtn = document.getElementById('prevReviewBtn');
  const nextBtn = document.getElementById('nextReviewBtn');
  const writeReviewBtn = document.getElementById('writeReviewBtn');
  const reviewModal = document.getElementById('reviewModal');
  const closeReviewModalBtn = document.getElementById('closeReviewModalBtn');
  const reviewForm = document.getElementById('reviewForm');

  let currentIndex = 0;
  if (!track || slides.length === 0) return;

  const updateSlider = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlider();
    });
  }

  // Auto slide every 6 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  }, 6000);

  // Write review modal handlers
  if (writeReviewBtn && reviewModal) {
    writeReviewBtn.addEventListener('click', () => {
      reviewModal.classList.add('active');
    });
  }

  if (closeReviewModalBtn && reviewModal) {
    closeReviewModalBtn.addEventListener('click', () => {
      reviewModal.classList.remove('active');
    });
  }

  if (reviewForm && reviewModal) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for sharing your experience! Your review has been submitted.');
      reviewModal.classList.remove('active');
      reviewForm.reset();
    });
  }
}

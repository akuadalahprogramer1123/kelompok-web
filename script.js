let currentIndex = 0;

function moveSlide(direction) {
  const slider = document.getElementById("slider");
  const totalSlides = document.querySelectorAll(".slider img").length;

  // Update indeks berdasarkan arah (1 atau -1)
  currentIndex += direction;

  // Logika agar slider kembali ke awal atau akhir (Looping)
  if (currentIndex >= totalSlides) {
    currentIndex = 0;
  } else if (currentIndex < 0) {
    currentIndex = totalSlides - 1;
  }

  // Geser slider berdasarkan lebar gambar (100%)
  const offset = -currentIndex * 100;
  slider.style.transform = `translateX(${offset}%)`;
}

// Opsional: Auto-play setiap 5 detik
setInterval(() => {
  moveSlide(1);
}, 5000);

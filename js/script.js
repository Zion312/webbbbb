let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

// Atur durasi tiap gambar (dalam milidetik)
const slideDurations = [3000, 3000, 3000, 3000, 7000]; // Foto ke-5 tampil 8 detik

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.add('hidden');
    if (i === index) {
      slide.classList.remove('hidden');
    }
  });

  // Atur waktu tampil gambar berikutnya
  setTimeout(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, slideDurations[index]);
}

// Mulai slideshow
showSlide(currentSlide);

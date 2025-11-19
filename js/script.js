const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;
const itemsPerView = 3;
let index = 0;

function updateCarousel() {
  slides.style.transform = `translateX(-${index * 100}%)`;
  document
    .querySelectorAll(".links a")
    .forEach((link) => link.classList.remove("active"));
  document
    .querySelector(`.links a[data-slide="${index}"]`)
    .classList.add("active");
}

document.querySelector(".next").addEventListener("click", () => {
  if (index < Math.ceil(totalSlides / itemsPerView) - 1) {
    index++;
  } else {
    index = 0;
  }
  updateCarousel();
});

document.querySelector(".prev").addEventListener("click", () => {
  if (index > 0) {
    index--;
  } else {
    index = Math.ceil(totalSlides / itemsPerView) - 1;
  }
  updateCarousel();
});

// الروابط
document.querySelectorAll(".links a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    index = parseInt(link.getAttribute("data-slide"));
    updateCarousel();
  });
});
// Cilents
const slider = document.querySelector(".clients-slider");
const cards = document.querySelectorAll(".client-card");
const prevBtn = document.querySelector(".client-prev");
const nextBtn = document.querySelector(".client-next");

let clientIndex = 0;
const total = cards.length;
const visible = window.innerWidth <= 768 ? 1 : 2; // موبايل يعرض 1, غيره يعرض 2

function updateSlider() {
  const cardWidth = cards[0].offsetWidth;
  slider.style.transform = `translateX(${-clientIndex * (cardWidth + 19)}px)`; 
  // +10px عشان يحسب المارجن بين الكروت
}

function nextSlide() {
  if (clientIndex < total - visible) {
    clientIndex++;
  } else {
    clientIndex = 0;
  }
  updateSlider();
}

function prevSlide() {
  if (clientIndex > 0) {
    clientIndex--;
  } else {
    clientIndex = total - visible;
  }
  updateSlider();
}

// أزرار التحكم
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// // Auto Slide كل 3 ثواني
 let autoSlide = setInterval(nextSlide, 3000);

// يوقف الـ Auto لما تقف بالماوس
slider.addEventListener("mouseover", () => clearInterval(autoSlide));
slider.addEventListener("mouseout", () => autoSlide = setInterval(nextSlide, 3000));

let up = document.getElementById(`up`);

window.onscroll = function () {
  if (scrollY >= 400) {
    up.style.display = `block`;
  } else {
    up.style.display = `none`;
  }
};
up.onclick = function () {
  scroll({
    left: 0,
    top: 0,
    behavior: "smooth",
  });
};

console.log("My website is working!");

function showGallerySlides(n) {
  let i;
  let slides = document.querySelectorAll("#gallery .slide");
  let dots = document.querySelectorAll(".gallery-dots .dot");
  let prevArrow = document.getElementById("galleryPrev");
  let nextArrow = document.getElementById("galleryNext");

  if (n > slides.length) {gallerySlideIndex = slides.length;}
  if (n < 1) {gallerySlideIndex = 1;}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  if(slides.length > 0 && gallerySlideIndex <= slides.length) {
    slides[gallerySlideIndex-1].style.display = "block";
    if(dots.length > 0) dots[gallerySlideIndex-1].className += " active";
  }
  // Show/hide arrows
  if (gallerySlideIndex === 1) {
    prevArrow.style.display = "none";
  } else {
    prevArrow.style.display = "block";
  }
  if (gallerySlideIndex === slides.length) {
    nextArrow.style.display = "none";
  } else {
    nextArrow.style.display = "block";
  }
}

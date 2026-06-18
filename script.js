const sliders = document.querySelectorAll(".slider");

sliders.forEach(slider => {

const slides = slider.querySelector(".slides");

const next = slider.querySelector(".next");
const prev = slider.querySelector(".prev");

let scrollAmount = 0;

next.addEventListener("click", () => {
scrollAmount += 370;
slides.scrollTo({
left: scrollAmount,
behavior: "smooth"
});
});

prev.addEventListener("click", () => {
scrollAmount -= 370;
slides.scrollTo({
left: scrollAmount,
behavior: "smooth"
});
});

});

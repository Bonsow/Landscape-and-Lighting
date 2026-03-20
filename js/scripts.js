const navBtn = document.querySelector("#navBtn")
const theNav = document.querySelector("#theNav")

navBtn.addEventListener("click", () => {
    navBtn.classList.toggle("open")
    theNav.classList.toggle("open")
})

const swiper = new Swiper('.swiper', {
  // Optional parameters
  loop: true,
  effect: "coverflow",
  speed: "500",

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  //auto play stuff
  autoplay: {
    delay: 5000,
  },
});
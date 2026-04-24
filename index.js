const scrollUp = document.querySelector(".scroll-up");

scrollUp.addEventListener("click", () => {
  window.scrollTo({
    top: 100,
    behavior: "smooth",
  });
});

console.log(scrollUp);

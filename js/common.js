// Общий скрипт для всех страниц: подсветка активной ссылки в меню + год в футере

document.addEventListener("DOMContentLoaded", function () {
  // Подсвечиваем ссылку на страницу, на которой мы сейчас находимся
  var currentPage = location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav__link");

  links.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("nav__link--active");
    }
  });

  // Подставляем текущий год в футер
  var yearBox = document.querySelector(".footer__year");
  if (yearBox) {
    yearBox.textContent = new Date().getFullYear();
  }
});

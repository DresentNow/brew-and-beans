// Скрипт только для главной страницы: смена слогана по клику

document.addEventListener("DOMContentLoaded", function () {
  var subtitle = document.querySelector(".hero__subtitle");
  if (!subtitle) {
    return;
  }

  var slogans = [
    "Кофе, который стоит того, чтобы проснуться",
    "Зерно своей обжарки — каждую неделю",
    "Заходите на чашку, оставайтесь на весь день",
  ];
  var index = 0;

  subtitle.addEventListener("click", function () {
    index = (index + 1) % slogans.length;
    subtitle.textContent = slogans[index];
  });
});

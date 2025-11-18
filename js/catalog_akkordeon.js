document.addEventListener("DOMContentLoaded", () => {

  function initAccordion(scope) {
    const toggles = scope.querySelectorAll(".menu_toggle");
    const submenuLinks = scope.querySelectorAll(".menu_level2 a");

    toggles.forEach(toggle => {
      // Удаляем старый обработчик, если есть
      toggle.removeEventListener("click", toggle._handler);
      toggle._handler = function (e) {
        e.preventDefault();
        const parent = toggle.closest(".menu_level1");
        const menu = parent.querySelector(".menu_level2");
        const isOpen = parent.classList.contains("open");

        // Закрываем все остальные
        scope.querySelectorAll(".menu_level1").forEach(item => {
          if (item !== parent) {
            item.classList.remove("open", "active");
            item.querySelector(".menu_toggle").setAttribute("aria-expanded", "false");
            const sub = item.querySelector(".menu_level2");
            if (sub) sub.style.maxHeight = null;
          }
        });

        // Открываем/закрываем текущий
        if (!isOpen) {
          parent.classList.add("open", "active");
          toggle.setAttribute("aria-expanded", "true");
          if (menu) menu.style.maxHeight = menu.scrollHeight + "px";
        } else {
          parent.classList.remove("open", "active");
          toggle.setAttribute("aria-expanded", "false");
          if (menu) menu.style.maxHeight = null;
        }
      };
      toggle.addEventListener("click", toggle._handler);
    });

    submenuLinks.forEach(link => {
      link.removeEventListener("click", link._handler);
      link._handler = function () {
        scope.querySelectorAll(".menu_level2 a").forEach(a => a.classList.remove("active"));
        scope.querySelectorAll(".menu_level1").forEach(item => item.classList.remove("active"));
        link.classList.add("active");
      };
      link.addEventListener("click", link._handler);
    });
  }

  // Инициализация аккордеона для всех меню
  document.querySelectorAll(".catalog_menu").forEach(menu => initAccordion(menu));

});

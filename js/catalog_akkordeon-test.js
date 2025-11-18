document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".menu_toggle > a");
  const submenuLinks = document.querySelectorAll(".menu_level2 a");

  toggles.forEach(toggle => {
    toggle.addEventListener("click", (e) => {
      const parent = toggle.closest(".menu_level1");
      const menu = parent.querySelector(".menu_level2");

      // Если подменю есть — предотвращаем переход
      if (menu && menu.children.length > 0) {
        e.preventDefault(); // важное изменение

        const isAlreadyOpen = parent.classList.contains("open");

        document.querySelectorAll(".menu_level1").forEach(item => {
          item.classList.remove("open", "active");
          const itemToggle = item.querySelector(".menu_toggle > a");
          itemToggle.setAttribute("aria-expanded", "false");
          const itemMenu = item.querySelector(".menu_level2");
          if (itemMenu) itemMenu.style.maxHeight = null;
        });

        if (!isAlreadyOpen) {
          parent.classList.add("open", "active");
          toggle.setAttribute("aria-expanded", "true");
          menu.style.maxHeight = menu.scrollHeight + "px";
        }
      }
      // если подменю нет — переход по ссылке произойдет
    });
  });

  submenuLinks.forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".menu_level2 a").forEach(a => a.classList.remove("active"));
      document.querySelectorAll(".menu_level1").forEach(item => item.classList.remove("active"));

      link.classList.add("active");
    });
  });
});

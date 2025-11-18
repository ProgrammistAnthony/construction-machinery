document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector(".menu-burger");
    const mobileMenu = document.querySelector(".mobile-menu");
    const closeBtn = document.querySelector(".mobile-close");

    const closeMenu = () => {
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
        document.querySelectorAll(".mobile-nav .has-submenu").forEach(item => {
            item.classList.remove("submenu-open");
            item.classList.remove("active");
        });
    };

    burger.addEventListener("click", () => {
        if (mobileMenu.classList.contains("open")) {
            closeMenu();
        } else {
            mobileMenu.classList.add("open");
            document.body.style.overflow = "hidden";
        }
    });

    closeBtn.addEventListener("click", () => {
        closeMenu();
    });

    const submenuToggles = document.querySelectorAll(".mobile-nav .has-submenu > a");

    // Рекурсивное удаление подсветки и закрытие вложенных подменю
    const removeActiveRecursively = (li) => {
        li.classList.remove("submenu-open");
        li.classList.remove("active");
        li.querySelectorAll(".has-submenu").forEach(child => {
            child.classList.remove("submenu-open");
            child.classList.remove("active");
        });
    };

    submenuToggles.forEach(toggle => {
        toggle.addEventListener("click", e => {
            e.preventDefault();
            const parent = toggle.parentElement;

            if (parent.classList.contains("submenu-open")) {
                // Закрываем текущее подменю и все вложенные
                removeActiveRecursively(parent);
            } else {
                // Закрываем соседние подменю на том же уровне
                const siblings = Array.from(parent.parentElement.children)
                    .filter(li => li !== parent && li.classList.contains("has-submenu"));
                siblings.forEach(sib => removeActiveRecursively(sib));

                // Открываем текущее подменю и подсвечиваем
                parent.classList.add("submenu-open");
                parent.classList.add("active");
            }
        });
    });
});

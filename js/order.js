document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;

        tabButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        tabContents.forEach(tc => {
          tc.classList.toggle("active", tc.id === target);
        });
      });
    });
  });

  document.querySelectorAll('.recommendation_article').forEach(article => {
    const stripe3 = article.querySelector('.stripe-3');
  
    function getBaseTop() {
      const width = window.innerWidth;
      if (width <= 576) return 118;  // как в CSS
      if (width <= 992) return 136;  // как в CSS
      return 176; // десктоп
    }
  
    function getCharsPerLine(isHover) {
      const width = window.innerWidth;
      if (width <= 576) return isHover ? 12 : 16; // мобилка — меньше помещается
      if (width <= 992) return isHover ? 14 : 18; // планшет
      return isHover ? 14 : 18; // десктоп
    }
  
    function adjustTop(isHover = false) {
      const baseTop = getBaseTop();
      const charsPerLine = getCharsPerLine(isHover);
      const textLength = stripe3.textContent.length;
  
      let newTop = baseTop;
      let remainingLength = textLength;
  
      while (remainingLength > charsPerLine) {
        newTop -= 36;
        remainingLength -= charsPerLine;
      }
  
      stripe3.style.top = `${newTop}px`;
    }
  
    // начальный вызов
    adjustTop();
  
    // пересчёт при hover
    article.addEventListener('mouseenter', () => adjustTop(true));
    article.addEventListener('mouseleave', () => adjustTop(false));
  
    // пересчёт при ресайзе
    window.addEventListener('resize', () => adjustTop());
  });
  
  
  
  
  
  
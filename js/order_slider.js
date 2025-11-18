document.addEventListener('DOMContentLoaded', () => {
  const slider   = document.querySelector('.order_slider');
  if (!slider) return;

  const mainImg  = slider.querySelector('.order_slider-main img');
  const thumbs   = [...slider.querySelectorAll('.thumb')];
  const prevBtn  = slider.querySelector('.order_slider-nav.orderPrev');
  const nextBtn  = slider.querySelector('.order_slider-nav.orderNext');
  const wrapper  = slider.querySelector('.order_slider-thumbs-wrapper');

  let index = 0;

  function scrollThumbIntoView(i){
    const t = thumbs[i];
    if (!t || !wrapper) return;

    const left  = t.offsetLeft;
    const right = left + t.offsetWidth;
    const min   = wrapper.scrollLeft;
    const max   = min + wrapper.clientWidth;

    if (left < min) {
      wrapper.scrollTo({ left, behavior: 'smooth' });
    } else if (right > max) {
      wrapper.scrollTo({ left: right - wrapper.clientWidth, behavior: 'smooth' });
    }
  }

  function show(i) {
    index = (i + thumbs.length) % thumbs.length;
    const src = thumbs[index].querySelector('img').getAttribute('src');
    mainImg.setAttribute('src', src);

    thumbs.forEach(t => t.classList.remove('active'));
    thumbs[index].classList.add('active');

    // автопрокрутка миниатюры в зону видимости
    scrollThumbIntoView(index);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => show(index - 1));
    nextBtn.addEventListener('click', () => show(index + 1));
  }
  thumbs.forEach((btn, i) => btn.addEventListener('click', () => show(i)));

  // горизонтальная прокрутка при вертикальном колёсике мыши
  if (wrapper) {
    wrapper.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        wrapper.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
  }

  show(0);
});


Fancybox.bind("[data-fancybox='order-gallery']", {
  Thumbs: {
    autoStart: true,
  },
  Toolbar: {
    display: ["close"],
  },
  Carousel: {
    transition: "crossfade", 
  },
});

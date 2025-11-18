document.addEventListener('DOMContentLoaded', () => {

  const track   = document.querySelector('.recommendation_articles');
  const prevBtn = document.querySelector('.recommendation_btn.prev');
  const nextBtn = document.querySelector('.recommendation_btn.next');

  if (!track) return;                     

  let cardWidth = 0, gap = 0;

  function recalc() {
    const card = track.querySelector('.recommendation_article');
    if (!card) return;

    gap       = parseFloat(getComputedStyle(track).gap) || 0;
    cardWidth = card.getBoundingClientRect().width + gap;

    updateButtons();                     
  }


  function slide(dir) {                   
    track.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  }

  prevBtn?.addEventListener('click', () => slide(-1));
  nextBtn?.addEventListener('click', () => slide( 1));


  function updateButtons() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const pos       = track.scrollLeft;

    prevBtn && (prevBtn.disabled = pos <= 0);
    nextBtn && (nextBtn.disabled = pos >= maxScroll - gap/2); 
  }

  track.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', recalc);

  recalc();
});
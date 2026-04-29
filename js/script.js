document.addEventListener('DOMContentLoaded', function () {
  if (window.innerWidth <= 768) {
    const cardsInOrder = [
      '.card-1',
      '.card-2',
      '.card-3',
      '.card-4',
      '.card-5',
    ];
    document.documentElement.style.setProperty('--swiper-navigation-size', '30px');
    const swiperWrapper = document.getElementById('swiper-wrapper');

    cardsInOrder.forEach(selector => {
      const card = document.querySelector(`#desktop-cards ${selector}`);
      if (card) {
        const slide = document.createElement('div');
        slide.classList.add('swiper-slide');
        slide.innerHTML = card.innerHTML;
        swiperWrapper.appendChild(slide);
      }
    });

    new Swiper('.services-slider-mobile', {
      slidesPerView: 'auto',
      spaceBetween: 16,
      centeredSlides: true,
      centeredSlidesBounds: true,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      on: {
        init: function (swiper) {
          swiper.slideTo(0, 0);
        }
      }
    });
  }
});
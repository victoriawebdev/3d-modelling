document.addEventListener('DOMContentLoaded', () => {
  // Burger
  const body = document.body;

  let burger = document.getElementById('burger'),
    nav = document.querySelector('.nav'),
    menuLinks = nav.querySelectorAll('.nav__link');

  burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    body.classList.toggle('stop-scroll');
  })

  window.addEventListener('keydown', (e) => {
    if(e.key === "Escape") {
      nav.classList.remove('active');
    }
  })

  if (window.matchMedia('(max-width: 575px').matches) {
    menuLinks.forEach((el) => {
      el.addEventListener('click', () => {
        nav.classList.remove('active');
        body.classList.remove('stop-scroll');
      })
    });
  };

  window.addEventListener('resize', () => {
    if (window.matchMedia('(max-width: 575px').matches) {
      menuLinks.forEach((el) => {
        el.addEventListener('click', () => {
          nav.classList.remove('active');
          body.classList.remove('stop-scroll');
        })
      });
    };
  });
})

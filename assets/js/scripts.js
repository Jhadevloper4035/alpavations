
$(function () {

    "use strict";

    var testim = new Swiper(".testim-sm .testim-swiper", {
        slidesPerView: 3,
        spaceBetween: 30,
        centeredSlides: true,
        loop: true,
        speed: 1500,
        autoplay: {
            delay: 5000,
        },
        loop: true,
        pagination: {
            el: ".testim-sm .swiper-pagination",
            clickable: true,
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
    });

});


$(function () {
    var width = $(window).width();
    if (width > 991) {

        "use strict";

        $(function () {
            let cards = gsap.utils.toArray(".work-card-ms .cards .card-item");

            let stickDistance = 0;

            let firstCardST = ScrollTrigger.create({
                trigger: cards[0],
                start: "center center"
            });

            let lastCardST = ScrollTrigger.create({
                trigger: cards[cards.length - 1],
                start: "bottom bottom"
            });

            cards.forEach((card, index) => {
                var scale = 1 - (cards.length - index) * 0;
                let scaleDown = gsap.to(card, { scale: scale, 'transform-origin': '"50% ' + (lastCardST.start + stickDistance) + '"' });

                ScrollTrigger.create({
                    trigger: card,
                    start: "center center",
                    end: () => lastCardST.start + stickDistance,
                    pin: true,
                    pinSpacing: false,
                    ease: "none",
                    animation: scaleDown,
                    toggleActions: "restart none none reverse"
                });
            });
        });

    }
});










// Fetch and render sight data
fetch('sight.data.json')
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById('routes-container');

        data.forEach(route => {
            const card = document.createElement('div');
            card.className = 'route-card';
            card.innerHTML = `
        <img src="${route.image}" alt="${route.title}" />
        <h3>${route.title}</h3>
        <p class="flight-info">🕒 ${route.duration} | 🏔 ${route.altitude} altitude</p>
        <p>${route.description}</p>
       <div class="btn-group">
  <a href="#" class="btn btn-read">
    <i class="fas fa-phone"></i> Call Us
  </a>
  <a href="#" class="btn btn-whatsapp">
    <i class="fab fa-whatsapp"></i> WhatsApp
  </a>
</div>
      `;
            container.appendChild(card);
        });
    })
    .catch(error => console.error('Failed to load data:', error));


document.addEventListener("DOMContentLoaded", loadFleetData);



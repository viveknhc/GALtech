function navbarShow() {
    let btn = document.getElementById("navToggle")
    btn.classList.toggle("active") ? document.getElementById("navLink").style.display = "block" : document.getElementById("navLink").style.display = "none";

};

AOS.init();



var swiper = new Swiper(".trendingSwiper", {
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    slidesPerView: 3,
    spaceBetween: 30,
    grabCursor: true,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    breakpoints: {

        200: {
            slidesPerView: 1,
            spaceBetween: 20
        },


        // When window width is >= 640px
        640: {
            slidesPerView: 1,
            spaceBetween: 20
        },
        // When window width is >= 768px
        767: {
            slidesPerView: 1,
            spaceBetween: 30
        },

        999: {
            slidesPerView: 2,
            spaceBetween: 30
        },
        // When window width is >= 1024px
        1024: {
            slidesPerView: 3,
            spaceBetween: 40
        }
    }
});
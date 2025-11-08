var swiper = new Swiper (".mySwiper-1", {
slidesPerview:1,
    spaceBetween: 30,
    loop:true,
    pagination: {
        el:".swiper-pagination",
        clickable: true,
    },
    navegation:{
        nexEl:".swiper-button-next",
        nexEl:".swiper-button-prev",
    }

});

        var swiper = Swiper (".mySwiper-2", {
slidesPerview:3,
    spaceBetween: 20,
    loop:true,
    loopFillGroupWithBlank:true,
        navegation: {
        nexEl:".swiper-button-next",
        nexEl:".swiper-button-prev",
    },
    breakpoints : {
        0: {
            slidesPerView:1,
        },
         520: {
            slidesPerView:2,
        },
         950: {
            slidesPerView:3,
        }
    }
});

let tabIpunt = document.querySelectorAll(".tabInput");

tabIpunt.forEach(function(input){
    input.addEventlistener('change',function(){
        let id = input.ariaValueMax;
        let thisSwiper = document.getElementById('swiper' + id);
        thisSwiper.swiper.update(); 
    })

});

   
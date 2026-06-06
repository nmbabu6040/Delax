// import 'bootstrap-icons/font/bootstrap-icons.css'; 

$(document).ready(function () {
    $('.counter').counterUp({
        delay: 10,
        time: 1000
    });
});


$('.testSlider').owlCarousel({
    loop:true,
    margin:30,
    responsiveClass:true,
    autoplay:true,
    center:true,
    dots:true,
    smartSpeed:1000,
    responsive:{
        0:{
            items:1,
           
        },
        600:{
            items:2,
         
        },
        1000:{
            items:3,
        }
    }
})

$('.logoSlider').owlCarousel({
    loop:true,
    margin:20,
    responsiveClass:true,
    autoplay:true,
    smartSpeed:1000,
    responsive:{
        0:{
            items:3,
           
        },
        600:{
            items:4,
         
        },
        1000:{
            items:6,
        }
    }
})

// scroll to top 
const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", function(e) {
    e.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
document.addEventListener("DOMContentLoaded", function() {
    
    var myCarousel = document.querySelector('#carouselExampleIndicators');
    if (myCarousel) {
        new bootstrap.Carousel(myCarousel, {
            interval: 3000, 
            wrap: true,     
            pause: 'hover'  
        });
    }

    var togglerBtn = document.querySelector('.hamburger-btn');
    var sideMenuElement = document.getElementById('sideMenu');
    
    if (togglerBtn && sideMenuElement) {
        var bsOffcanvas = new bootstrap.Offcanvas(sideMenuElement);
        
        togglerBtn.addEventListener('mouseenter', function() {
            if (window.innerWidth > 991) {
                bsOffcanvas.show();
            }
        });
    }
});
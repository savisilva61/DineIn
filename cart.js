/* script.js */

document.addEventListener("DOMContentLoaded", function() {

    // Desktop Hover functionality for the side menu
    var togglerBtn = document.querySelector('.hamburger-btn');
    var sideMenuElement = document.getElementById('sideMenu');
    
    if (togglerBtn && sideMenuElement) {
        var bsOffcanvas = new bootstrap.Offcanvas(sideMenuElement);
        
        togglerBtn.addEventListener('mouseenter', function() {
            // Only trigger hover on larger screens (prevent breaking mobile touch interaction)
            if (window.innerWidth > 991) {
                bsOffcanvas.show();
            }
        });
    }

});
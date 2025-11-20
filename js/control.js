// JavaScript Document
var typed = new Typed('.element', {
strings: ["Web Designer.", "Graphic Design.","3D animation."],
typeSpeed:50,
backSpeed:50,
loop:true,
});
$('.timeline-panel').click(function() {
    $('.timeline-body', this).toggle(); // p00f
});
AOS.init();
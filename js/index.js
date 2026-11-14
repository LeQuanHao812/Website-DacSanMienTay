
// Lấy các phần tử
var navContainer = document.querySelector('.header-nav2-container');
var nav = document.querySelector('.header-nav2');

var burger = document.getElementById('burger-menu');
var menu = document.getElementById('nav2-menu');

var productsToggle = document.getElementById('products-toggle');
var productsMenu = document.querySelector('.header-nav2__dropdown-menu');


// 1. STICKY NAVIGATION
var navPosition = navContainer.getBoundingClientRect().top
                + window.pageYOffset;

window.addEventListener('scroll', function() {

    if (window.pageYOffset >= navPosition) {
        nav.classList.add('header-nav2--sticky');
    } else {
        nav.classList.remove('header-nav2--sticky');
    }

});


// Cập nhật vị trí khi thay đổi kích thước màn hình
window.addEventListener('resize', function() {

    nav.classList.remove('header-nav2--sticky');

    navPosition = navContainer.getBoundingClientRect().top
                + window.pageYOffset;

});


// 2. BURGER MENU
burger.addEventListener('click', function() {

    menu.classList.toggle('header-nav2__menu--open');

    var isOpen = menu.classList.contains('header-nav2__menu--open');

    burger.setAttribute('aria-expanded', isOpen);

});


// 3. DANH MỤC SẢN PHẨM
productsToggle.addEventListener('click', function() {

    productsMenu.classList.toggle('header-nav2__dropdown-menu--open');

    var isOpen = productsMenu.classList.contains(
        'header-nav2__dropdown-menu--open'
    );

    productsToggle.setAttribute('aria-expanded', isOpen);

});


// 4. Đóng menu khi chọn đường dẫn
var menuLinks = menu.querySelectorAll('a');

menuLinks.forEach(function(link) {

    link.addEventListener('click', function() {

        menu.classList.remove('header-nav2__menu--open');

        productsMenu.classList.remove(
            'header-nav2__dropdown-menu--open'
        );

        burger.setAttribute('aria-expanded', 'false');
        productsToggle.setAttribute('aria-expanded', 'false');

    });

});

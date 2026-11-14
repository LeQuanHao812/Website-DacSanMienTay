
var loginForm = document.getElementById('login-form');
var registerForm = document.getElementById('register-form');

var showRegister = document.getElementById('show-register');
var showLogin = document.getElementById('show-login');

// Chuyển sang đăng ký
showRegister.addEventListener('click', function() {
    loginForm.hidden = true;
    registerForm.hidden = false;
});

// Chuyển sang đăng nhập
showLogin.addEventListener('click', function() {
    registerForm.hidden = true;
    loginForm.hidden = false;
});

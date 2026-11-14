const form = document.getElementById('form');
const email = document.getElementById('email');
const password = document.getElementById('password');

function errorMsg(elmt , msg){
    const formRow = elmt.parentElement.parentElement;

    if (formRow.classList.contains('success')){
        formRow.classList.remove('success');
        formRow.classList.add('failure');
    } else{
        formRow.classList.add('failure');
    }

    formRow.lastElementChild.textContent = msg;
}

function successMsg(elmt, msg){
    const formRow = elmt.parentElement.parentElement;

    if (formRow.classList.contains('failure')){
        formRow.classList.remove('failure');
        formRow.classList.add('success');
    } else{
        formRow.classList.add('success');
    }

    formRow.lastElementChild.textContent = msg;
}

function checkEmpty(elmt)
{
    if(elmt.value === ''){
        errorMsg(elmt, "\u274C Không được để trống mục này!");
    } else {
        successMsg(elmt, "\u2713 Thông tin hợp lệ!" );
    }
}


function validateEmail(el) {
    const regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return regexEmail.test(String(el.value).toLowerCase());    
}

function checkEmail(e)
{
    const emailEl = e.target;
    const cross = String.fromCodePoint(0x274C);
    console.log(`Phần tử được chọn là ${emailEl.tagName}#${email.id}`)
    if(!validateEmail(emailEl)){
        errorMsg(emailEl, cross + " Email không hợp lệ!");
    } else{
        successMsg(emailEl, "\u2713 Thông tin hợp lệ!");
    }
}


password.addEventListener('blur', function(){checkEmpty(password)},false);

email.addEventListener('blur', checkEmail);



// Chuyển sang form đăng ký

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

const showLoginForm = document.getElementById('show-login');
const showRegisterForm = document.getElementById('show-register');

showLoginForm.addEventListener('click',function(){
    registerForm.hidden = true;
    loginForm.hidden = false;
},false);

showRegisterForm.addEventListener('click',function(){
    registerForm.hidden = false;
    loginForm.hidden = true;
},false);


// Register form
const name = document.getElementById('name');
const emailRe = document.getElementById('emailRe');
const phone = document.getElementById('phone');
const passwordRe = document.getElementById('passwordRe');
const checkPassword = document.getElementById('checkpassword');
const agree = document.getElementById('agree');

function validatePhone(el) {
    const regexPhone = /^0\d{9}$/;
    return regexPhone.test(el.value);
}

function checkPhone(e) {
    const phoneEl = e.target;
    const cross = String.fromCodePoint(0x274C);

    if(!validatePhone(phoneEl)){
        errorMsg(phoneEl, cross + " SĐT không hợp lệ!");
    } else {
        successMsg(phoneEl, "\u2713 Thông tin hợp lệ!");
    }
}

function checkPasswordLength(e) {
    const passwordEl = e.target;

    if (passwordEl.value.length < 8) {
        errorMsg(passwordEl, '❌ Mật khẩu phải có ít nhất 8 ký tự!');
    } else {
        successMsg(passwordEl, '✓ Mật khẩu hợp lệ!');
    }
}

function checkConfirmPassword(e) {
    const confirmEl = e.target;
    if (confirmEl.value !== passwordRe.value) {
        errorMsg(confirmEl, '❌ Mật khẩu xác nhận không khớp!');
    } else {
        successMsg(confirmEl, '✓ Mật khẩu trùng khớp!');
    }
}

function checkAgree(e) {
    const agreeEl = e.target;

    if (!agreeEl.checked) {
        errorMsg(agreeEl, '❌ Bạn phải đồng ý với điều khoản!');
    } else {
        successMsg(agreeEl, '✓ Bạn đã đồng ý điều khoản!');
    }
}




name.addEventListener('blur', function(){checkEmpty(name)}, false);

emailRe.addEventListener('blur', checkEmail, false);

phone.addEventListener('blur', checkPhone, false);

passwordRe.addEventListener('blur', checkPasswordLength, false);

checkPassword.addEventListener('blur', checkConfirmPassword, false);

agree.addEventListener('change', checkAgree, false);
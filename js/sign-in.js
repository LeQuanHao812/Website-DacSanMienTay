const email = document.getElementById('email'); //Lấy phần tử input email
const password = document.getElementById('password'); //Lấy phần tử input password

// Hàm hiển thị thông báo lỗi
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

// Hàm hiển thị thông báo thành công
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

// Hàm kiểm tra input có rỗng hay không
function checkEmpty(elmt)
{
    if(elmt.value === ''){
        errorMsg(elmt, "\u274C Không được để trống mục này!");
    } else {
        successMsg(elmt, "\u2713 Thông tin hợp lệ!" );
    }
}


// Hàm kiểm tra email hợp lệ
function validateEmail(el) {
    const regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return regexEmail.test(String(el.value).toLowerCase());    
}

// Hàm kiểm tra email hợp lệ và hiển thị thông báo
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

// Hàm kiểm tra số điện thoại hợp lệ
function validatePhone(el) {
    const regexPhone = /^0\d{9}$/;
    return regexPhone.test(el.value);
}

// Hàm kiểm tra số điện thoại hợp lệ và hiển thị thông báo
function checkPhone(e) {
    const phoneEl = e.target;
    const cross = String.fromCodePoint(0x274C);

    if(!validatePhone(phoneEl)){
        errorMsg(phoneEl, cross + " SĐT không hợp lệ!");
    } else {
        successMsg(phoneEl, "\u2713 Thông tin hợp lệ!");
    }
}

// Hàm kiểm tra độ dài mật khẩu và hiển thị thông báo
function checkPasswordLength(e) {
    const passwordEl = e.target;

    if (passwordEl.value.length < 8) {
        errorMsg(passwordEl, '❌ Mật khẩu phải có ít nhất 8 ký tự!');
    } else {
        successMsg(passwordEl, '✓ Mật khẩu hợp lệ!');
    }
}

// Hàm kiểm tra mật khẩu xác nhận và hiển thị thông báo
function checkConfirmPassword(e) {
    const confirmEl = e.target;
    if (confirmEl.value !== passwordRe.value) {
        errorMsg(confirmEl, '❌ Mật khẩu xác nhận không khớp!');
    } else {
        successMsg(confirmEl, '✓ Mật khẩu trùng khớp!');
    }
}

// Hàm kiểm tra đồng ý điều khoản và hiển thị thông báo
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





// ========================================
// 1. LẤY CÁC PHẦN TỬ FORM
// ========================================

const loginFormElement = document.getElementById('loginForm');
const registerFormElement = document.getElementById('registerForm');

// ========================================
// 2. CÁC HÀM LÀM VIỆC VỚI LOCAL STORAGE
// ========================================

// Lấy danh sách tài khoản đã đăng ký
function getUsers() {
    const data = localStorage.getItem('users');
    if (data === null) {
        return [];
    }
    const users = JSON.parse(data);
    return users;
}

// Lưu danh sách tài khoản vào LocalStorage
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// ========================================
// 3. XỬ LÝ ĐĂNG KÝ
// ========================================

registerFormElement.addEventListener('submit', function(e) {

    // Ngăn form tải lại trang
    e.preventDefault();

    // Kiểm tra thông tin đăng ký
    if (
        name.value.trim() === '' ||
        emailRe.value.trim() === '' ||
        phone.value.trim() === '' ||
        passwordRe.value === '' ||
        checkPassword.value === ''
    ) {
        alert('Vui lòng nhập đầy đủ thông tin!');
        return;
    }

    // Kiểm tra email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(emailRe.value.trim())) {
        alert('Email không hợp lệ!');
        return;
    }

    // Kiểm tra số điện thoại
    if (!validatePhone(phone)) {
        alert('Số điện thoại không hợp lệ!');
        return;
    }

    // Kiểm tra độ dài mật khẩu
    if (passwordRe.value.length < 8) {
        alert('Mật khẩu phải có ít nhất 8 ký tự!');
        return;
    }

    // Kiểm tra mật khẩu xác nhận
    if (passwordRe.value !== checkPassword.value) {
        alert('Mật khẩu xác nhận không khớp!');
        return;
    }

    // Kiểm tra đồng ý điều khoản
    if (!agree.checked) {
        alert('Bạn phải đồng ý với điều khoản!');
        return;
    }

    // Lấy danh sách tài khoản
    const users = getUsers();

    // Kiểm tra email đã tồn tại chưa
    const existedUser = users.find(function(user) {
        return user.email === emailRe.value.trim();
    });

    if (existedUser) {
        alert('Email này đã được đăng ký!');
        return;
    }

    // Tạo đối tượng tài khoản mới
    const newUser = {
        name: name.value.trim(),
        email: emailRe.value.trim(),
        phone: phone.value.trim(),
        password: passwordRe.value
    };

    // Thêm tài khoản mới vào danh sách
    users.push(newUser);

    // Lưu danh sách tài khoản
    saveUsers(users);

    alert('Đăng ký tài khoản thành công!');

    // Chuyển sang form đăng nhập
    email.value = newUser.email;

    registerFormElement.reset();
    showLoginForm.click();

}, false);


// ========================================
// 4. XỬ LÝ ĐĂNG NHẬP
// ========================================

loginFormElement.addEventListener('submit', function(e) {

    // Ngăn form tải lại trang
    e.preventDefault();

    // Lấy thông tin người dùng nhập
    const inputEmail = email.value.trim();
    const inputPassword = password.value;

    // Kiểm tra dữ liệu đầu vào
    if (inputEmail === '' || inputPassword === '') {
        alert('Vui lòng nhập email và mật khẩu!');
        return;
    }

    // Lấy danh sách tài khoản
    const users = getUsers();

    // Tìm tài khoản có email và mật khẩu trùng khớp
    const currentUser = users.find(function(user) {
        return user.email === inputEmail &&
               user.password === inputPassword;
    });

    // Kiểm tra kết quả
    if (currentUser) {

        alert('Đăng nhập thành công! Xin chào ' + currentUser.name);

        // Chuyển về trang chủ
        window.location.href = '../index.html';

    } else {

        // Hiển thị lỗi đăng nhập
        const passwordRow = password.parentElement.parentElement;

        passwordRow.classList.remove('success');
        passwordRow.classList.add('failure');

        passwordRow.lastElementChild.textContent =
            '❌ Tài khoản hoặc mật khẩu không đúng!';

    }

}, false);

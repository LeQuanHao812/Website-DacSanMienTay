// Lê Quân Hạo B2408847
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
    const cross = String.fromCodePoint(0x274C); // Biểu tượng X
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

const loginForm = document.getElementById('login-form'); //Lấy phần tử form đăng nhập
const registerForm = document.getElementById('register-form'); //Lấy phần tử form đăng ký

const showLoginForm = document.getElementById('show-login'); //Lấy phần tử nút chuyển sang form đăng nhập
const showRegisterForm = document.getElementById('show-register'); //Lấy phần tử nút chuyển sang form đăng ký

// Hiển thị form đăng nhập
showLoginForm.addEventListener('click',function(){
    registerForm.hidden = true;
    loginForm.hidden = false;
},false);

// Hiển thị form đăng ký
showRegisterForm.addEventListener('click',function(){
    registerForm.hidden = false;
    loginForm.hidden = true;
},false);


// Register form
const name = document.getElementById('name');    //Lấy phần tử input tên
const emailRe = document.getElementById('emailRe'); //Lấy phần tử input email đăng ký
const phone = document.getElementById('phone'); //Lấy phần tử input số điện thoại đăng ký
const passwordRe = document.getElementById('passwordRe');   //Lấy phần tử input mật khẩu đăng ký
const checkPassword = document.getElementById('checkpassword');     //Lấy phần tử input xác nhận mật khẩu
const agree = document.getElementById('agree');    //Lấy phần tử checkbox đồng ý điều khoản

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





//LẤY CÁC PHẦN TỬ FORM ĐĂNG KÝ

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


// Kiểm tra email đã được đăng ký hay chưa
function checkExistedEmail(users, inputEmail) {
   for (let i = 0; i < users.length; i++) {
        const user = users[i];
        if (user.email === inputEmail) {
            return user;
        }
    }
    return null;
}

//Xử lý đăng ký tài khoản

registerFormElement.addEventListener('submit', function(e) {

   
    e.preventDefault();

    // Kiểm tra thông tin đăng ký
    if (
        name.value === '' ||
        emailRe.value=== '' ||
        phone.value === '' ||
        passwordRe.value === '' ||
        checkPassword.value === ''
    ) {
        alert('Vui lòng nhập đầy đủ thông tin!');
        return;
    }

 // Kiểm tra email
    if (!validateEmail(emailRe)) {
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

    // Lấy email người dùng nhập
    const inputEmail = emailRe.value;

    // Kiểm tra email đã tồn tại chưa
    const existedUser = checkExistedEmail(users, inputEmail);

    // Nếu email đã tồn tại
    if (existedUser !== null) {
        alert('Email này đã được đăng ký!');
        return;
    }

    // Tạo tài khoản mới
    const newUser = {
        name: name.value,
        email: emailRe.value,
        phone: phone.value,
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



// Xử lý đăng nhập tài khoản
loginFormElement.addEventListener('submit', function(e) {

    // Ngăn form tải lại trang
    e.preventDefault();

    // Lấy thông tin người dùng nhập
    const inputEmail = email.value;
    const inputPassword = password.value;

    // Kiểm tra dữ liệu đầu vào
    if (inputEmail === '' || inputPassword === '') {
        alert('Vui lòng nhập email và mật khẩu!');
        return;
    }

    // Lấy danh sách tài khoản
        const users = getUsers();

    // Khởi tạo biến lưu tài khoản tìm được
    let currentUser = null;

    // Duyệt qua danh sách tài khoản
    for (let i = 0; i < users.length; i++) {

        // Lấy tài khoản tại vị trí i
        const user = users[i];

        // Kiểm tra email và mật khẩu
        if (
            user.email === inputEmail &&
            user.password === inputPassword
        ) {

            // Lưu tài khoản tìm được
            currentUser = user;

            // Dừng vòng lặp
            break;
        }
    }

    // Kiểm tra kết quả
    if (currentUser !== null) {

        // Lưu người dùng đang đăng nhập rồi hiện thông tin
        saveCurrentUser(currentUser);
        showProfile(currentUser);

    } else {

        // Hiển thị lỗi đăng nhập
        const passwordRow = password.parentElement.parentElement;

        passwordRow.classList.remove('success');
        passwordRow.classList.add('failure');

        passwordRow.lastElementChild.textContent =
            '❌ Tài khoản hoặc mật khẩu không đúng!';

    }

}, false);

// PHIÊN ĐĂNG NHẬP (currentUser)

const CURRENT_USER_KEY = 'currentUser';

const profileSection = document.getElementById('profile');
const profileAvatar = document.getElementById('profile-avatar');
const profileName = document.getElementById('profile-name');
const profileEmail = document.getElementById('profile-email');
const profilePhone = document.getElementById('profile-phone');
const logoutBtn = document.getElementById('logout-btn');

// Lấy người dùng đang đăng nhập (null nếu chưa đăng nhập)
function getCurrentUser() {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    if (data === null) {
        return null;
    }
    return JSON.parse(data);
}

// Lưu người dùng đang đăng nhập (KHÔNG lưu mật khẩu)
function saveCurrentUser(user) {
    const safeUser = {
        name: user.name,
        email: user.email,
        phone: user.phone
    };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
}

// Hiển thị thông tin người dùng, ẩn hai form đăng nhập / đăng ký
function showProfile(user) {
    profileName.textContent = user.name;
    profileEmail.textContent = user.email;
    profilePhone.textContent = user.phone;
    profileAvatar.textContent = user.name.charAt(0).toUpperCase(); // chữ cái đầu tên

    loginForm.hidden = true;
    registerForm.hidden = true;
    profileSection.hidden = false;
}

// Đăng xuất: xóa currentUser, quay lại form đăng nhập
function logout() {
    localStorage.removeItem(CURRENT_USER_KEY);

    // Xóa nội dung và trạng thái thông báo của form đăng nhập
    loginFormElement.reset();
    const rows = document.querySelectorAll('.formRow');
    for (let i = 0; i < rows.length; i++) {
        rows[i].classList.remove('success', 'failure');
    }

    profileSection.hidden = true;
    loginForm.hidden = false;
}

logoutBtn.addEventListener('click', logout, false);

// Khi mở trang: nếu đã đăng nhập từ trước thì hiện thông tin luôn
const savedUser = getCurrentUser();
if (savedUser !== null) {
    showProfile(savedUser);
}
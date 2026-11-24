
//Lê Quân Hạo B2408847

const menuButton = document.querySelector(".header-menu"); // Lấy phần tử nút menu
const navMenu = document.querySelector(".header-nav"); // Lấy phần tử menu

// Đóng menu
function closeMenu() {
    navMenu.classList.remove("is-open"); // Xóa class is-open
    menuButton.setAttribute("aria-expanded", "false"); // Cập nhật trạng thái menu là đóng
    menuButton.setAttribute("aria-label", "Mở menu");
}

//Mở menu
function openMenu() {
    navMenu.classList.add("is-open"); // Thêm class is-open
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Đóng menu");

}

// Xử lý sự kiện click vào nút menu
function handleMenuClick(event) {
    event.stopPropagation();
    const isMenuOpen = navMenu.classList.contains("is-open");

    if (isMenuOpen === true) {
        closeMenu();
    } else {
        openMenu();
    }

}

// Đóng menu khi click ra ngoài
function handleOutsideClick(event) {
    const clickedElement = event.target;
    const isInsideButton = menuButton.contains(clickedElement); // Kiểm tra xem phần tử được click có nằm trong nút menu không
    const isInsideMenu = navMenu.contains(clickedElement); // Kiểm tra xem phần tử được click có nằm trong menu không
    if (isInsideButton === false && isInsideMenu === false) {
        closeMenu();

    }

}


// Thêm sự kiện click cho nút menu và các liên kết trong menu
if (menuButton !== null && navMenu !== null) {
    menuButton.addEventListener("click", handleMenuClick);
    const menuLinks = navMenu.querySelectorAll("a");
    menuLinks.forEach(function(link) {
        link.addEventListener("click", closeMenu);
    });
    document.addEventListener("click", handleOutsideClick);

}


// ===================================
// 1. LẤY CÁC PHẦN TỬ HTML
// ===================================

const menuButton = document.querySelector(".header-menu");
const navMenu = document.querySelector(".header-nav2");


// ===================================
// 2. KIỂM TRA PHẦN TỬ
// ===================================

if (menuButton && navMenu) {

    // Hàm đóng menu
    function closeMenu() {
        navMenu.classList.remove("is-open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Mở menu");
    }


    // ===================================
    // 3. ĐÓNG / MỞ MENU
    // ===================================

    menuButton.addEventListener("click", function (event) {

        event.stopPropagation();

        navMenu.classList.toggle("is-open");

        const isOpen = navMenu.classList.contains("is-open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Đóng menu" : "Mở menu"
        );

    });


    // ===================================
    // 4. ĐÓNG MENU KHI CHỌN LIÊN KẾT
    // ===================================

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // ===================================
    // 5. ĐÓNG MENU KHI NHẤN BÊN NGOÀI
    // ===================================

    document.addEventListener("click", function (event) {

        if (
            !menuButton.contains(event.target) &&
            !navMenu.contains(event.target)
        ) {
            closeMenu();
        }

    });

}

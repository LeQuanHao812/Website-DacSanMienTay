
// ===================================
// 1. LẤY CÁC PHẦN TỬ HTML
// ===================================

// Lấy tất cả nhóm sản phẩm
const productGroups = document.querySelectorAll(".product-group");

// Lấy tất cả thẻ sản phẩm
const productCards = document.querySelectorAll(".product-card");

// Lấy các đường dẫn danh mục bên trái
const sidebarLinks = document.querySelectorAll(".ds a[data-group]");


// ===================================
// 2. HÀM ẨN / HIỆN PHẦN TỬ
// ===================================

function setVisibility(element, shouldShow) {

    if (shouldShow) {
        element.style.display = "";
    } else {
        element.style.display = "none";
    }
}


// ===================================
// 3. HÀM LỌC SẢN PHẨM
// ===================================

function filterProducts(selectedGroupId) {

    // Duyệt qua từng sản phẩm
    productCards.forEach(function(card) {

        // Lấy giá trị data-category của sản phẩm
        const groupId = card.dataset.category;

        // Kiểm tra sản phẩm có thuộc danh mục được chọn không
        if (selectedGroupId === "all" || groupId === selectedGroupId) {

            // Hiển thị sản phẩm
            setVisibility(card, true);

        } else {

            // Ẩn sản phẩm
            setVisibility(card, false);
        }
    });


    // Duyệt qua từng nhóm sản phẩm
    productGroups.forEach(function(group) {

        // Lấy các sản phẩm đang được hiển thị trong nhóm
        const visibleCards = group.querySelectorAll(
            ".product-card:not([style*='display: none'])"
        );

        // Nếu nhóm có sản phẩm thì hiển thị nhóm
        if (visibleCards.length > 0) {

            setVisibility(group, true);

        } else {

            // Nếu không có sản phẩm thì ẩn nhóm
            setVisibility(group, false);
        }
    });
}


// ===================================
// 4. XỬ LÝ KHI NHẤN DANH MỤC BÊN TRÁI
// ===================================

sidebarLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        // Ngăn trình duyệt chuyển đến vị trí của thẻ HTML
        event.preventDefault();

        // Lấy giá trị data-group của danh mục được nhấn
        const selectedGroupId = this.dataset.group;

        // Gọi hàm lọc sản phẩm
        filterProducts(selectedGroupId);

    });

});


// ===================================
// 5. XỬ LÝ DANH MỤC TỪ URL
// ===================================

// Lấy các tham số trên URL
const urlParams = new URLSearchParams(window.location.search);

// Lấy giá trị category trên URL
const categoryFromURL = urlParams.get("category");

// Kiểm tra danh mục trên URL có tồn tại không
const selectedCategoryExists = Array.from(productGroups).some(
    function(group) {
        return group.id === categoryFromURL;
    }
);

// Nếu URL có danh mục hợp lệ thì lọc theo danh mục đó
if (selectedCategoryExists) {

    filterProducts(categoryFromURL);

} else {

    // Nếu không có danh mục hoặc danh mục không hợp lệ
    // Hiển thị tất cả sản phẩm
    filterProducts("all");

}

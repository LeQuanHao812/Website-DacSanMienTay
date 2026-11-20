// Lấy các phần tử HTML
const quantityInput = document.getElementById("quantity");
const decreaseBtn = document.getElementById("decrease-quantity");
const increaseBtn = document.getElementById("increase-quantity");

// Giảm số lượng
decreaseBtn.addEventListener("click", function() {
    let quantity = parseInt(quantityInput.value) || 1;

    if (quantity > 1) {
        quantity--;
    }

    quantityInput.value = quantity;
});

// Tăng số lượng
increaseBtn.addEventListener("click", function() {
    let quantity = parseInt(quantityInput.value) || 1;

    quantity++;

    quantityInput.value = quantity;
});


// Thay đổi ảnh sản phẩm
const mainImage = document.getElementById("main-image");
const thumbnails = document.querySelectorAll(".thumbnail");

thumbnails.forEach(function(image) {
    image.addEventListener("click", function() {

        // Thay đổi ảnh chính
        mainImage.src = image.src;

        // Thay đổi ảnh mô tả
        mainImage.alt = image.alt;

        // Xóa class active ở tất cả ảnh nhỏ
        thumbnails.forEach(function(img) {
            img.classList.remove("active");
        });

        // Thêm active cho ảnh được chọn
        image.classList.add("active");
    });
});
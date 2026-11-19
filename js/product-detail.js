function changeQuantity(amount) {
    const quantityInput = document.getElementById("quantity");

    let quantity = parseInt(quantityInput.value) || 1;
    quantity += amount;

    if(quantity < 1) {
        quantity = 1;
    }

    quantityInput.value = quantity;
}

function changeImage(element) {
    const mainImage = document.getElementById("main-image");

    // Thay đổi ảnh chính
    mainImage.src = element.src;

    // Thay đổi ảnh mô tả
    mainImage.alt = element.alt;

    // Xóa class active ở tất cả ảnh nhỏ
    const thumbnails = document.querySelectorAll(".thumbnail");

    thumbnails.forEach(function (image) {
        image.classList.remove("active");
    });

    // Thêm active cho ảnh đang được chọn
    element.classList.add("active");
}
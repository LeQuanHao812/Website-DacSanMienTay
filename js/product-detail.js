// =====================================
// 1. THAY ĐỔI SỐ LƯỢNG SẢN PHẨM
// =====================================

function changeDetailQuantity(amount) {
    const quantityInput = document.getElementById("quantity");

    if (!quantityInput) return;

    let quantity = parseInt(quantityInput.value, 10) || 1;

    quantity += amount;

    quantityInput.value = Math.max(1, quantity);
}


// =====================================
// 2. THAY ĐỔI ẢNH SẢN PHẨM
// =====================================

function changeImage(element) {
    const mainImage = document.getElementById("main-image");

    if (!mainImage || !element) return;

    // Thay đổi ảnh chính
    mainImage.src = element.src;
    mainImage.alt = element.alt;

    // Xóa class active ở tất cả ảnh nhỏ
    const thumbnails = document.querySelectorAll(".thumbnail");

    thumbnails.forEach(function(image) {
        image.classList.remove("active");
    });

    // Thêm active cho ảnh được chọn
    element.classList.add("active");
}


// =====================================
// 3. LẤY VÀ HIỂN THỊ THÔNG TIN SẢN PHẨM
// =====================================

document.addEventListener("DOMContentLoaded", function() {
    const quantityInput = document.getElementById("quantity");
    const decreaseButton = document.getElementById("decrease-quantity");
    const increaseButton = document.getElementById("increase-quantity");

        if (decreaseButton) {
            decreaseButton.addEventListener("click", function() {
                changeDetailQuantity(-1);
            });
        }

        if (increaseButton) {
            increaseButton.addEventListener("click", function() {
                changeDetailQuantity(1);
            });
        }

    if (quantityInput) {
        function normalizeQuantity() {
            quantityInput.value = Math.max(
                1,
                parseInt(quantityInput.value, 10) || 1
            );
        }

        quantityInput.addEventListener("input", normalizeQuantity);
        quantityInput.addEventListener("change", normalizeQuantity);
    }

    // ---------------------------------
    // 3.1. LẤY MÃ SẢN PHẨM TỪ URL
    // ---------------------------------

    const urlParams = new URLSearchParams(window.location.search);

    const productId = urlParams.get("id");

    console.log("Mã sản phẩm trên URL:", productId);


    // ---------------------------------
    // 3.2. TÌM SẢN PHẨM TRONG HTML
    // ---------------------------------

    const products = document.querySelectorAll(
        ".product-data .product-card"
    );

    let selectedProduct = null;

    products.forEach(function(product) {

        // Lấy mã sản phẩm trong HTML
        const idElement = product.querySelector(
            ".product-card__content p[hidden]"
        );

        // Kiểm tra phần tử mã sản phẩm có tồn tại không
        if (!idElement) return;

        const id = idElement.textContent.trim();

        // So sánh mã sản phẩm với mã trên URL
        if (id === productId) {
            selectedProduct = product;
        }

    });

    console.log("Sản phẩm được chọn:", selectedProduct);


    // ---------------------------------
    // 3.3. KIỂM TRA SẢN PHẨM
    // ---------------------------------

    if (!selectedProduct) {

        document.querySelector(".section2").innerHTML =
            "<h2>Không tìm thấy sản phẩm!</h2>";

        console.error("Không tìm thấy sản phẩm có mã:", productId);

        return;
    }


    // ---------------------------------
    // 3.4. ĐỌC THÔNG TIN SẢN PHẨM
    // ---------------------------------

    const id = selectedProduct.querySelector(
        ".product-card__content p[hidden]"
    ).textContent.trim();

    const name = selectedProduct.querySelector(
        ".product-card__name"
    ).textContent.trim();

    const price = selectedProduct.querySelector(
        ".product-card__price"
    ).textContent.trim();

    const meta = selectedProduct.querySelectorAll(
        ".product-card__meta"
    );

    const origin = meta[0].textContent
        .replace("Xuất xứ:", "")
        .trim();

    const specification = meta[1].textContent
        .replace("Quy cách:", "")
        .trim();

    const image = selectedProduct.querySelector(
        ".product-card__banner__img1"
    ).getAttribute("src");


    // ---------------------------------
    // 3.5. HIỂN THỊ THÔNG TIN SẢN PHẨM
    // ---------------------------------

    document.getElementById("main-image").src = image;

    document.getElementById("product-name").textContent = name;

    document.getElementById("breadcrumb-name").textContent = name;

    document.getElementById("product-price").textContent = price;

    document.getElementById("product-id").textContent = id;

    document.getElementById("product-origin").textContent = origin;

    document.getElementById("product-specification").textContent =
        specification;

    document.getElementById("detail-origin").textContent = origin;

    document.getElementById("detail-specification").textContent =
        specification;


});


// Lấy thông tin sản phẩm từ trang chi tiết
function getDetailProductInfo() {
    const quantityInput = document.querySelector('#quantity');
    const quantity = Math.max(1, parseInt(quantityInput.value, 10) || 1);
    quantityInput.value = quantity;

    return {
        id: document.querySelector('#product-id').textContent.trim(),
        name: document.querySelector('#product-name').textContent.trim(),
        price: getPriceNumber(
            document.querySelector('#product-price').textContent
        ),
        image: document.querySelector('#main-image').getAttribute('src'),
        origin: document.querySelector('#product-origin').textContent.trim(),
        specification: document.querySelector('#product-specification').textContent.trim(),
        quantity: quantity
    };
}

// Thêm sản phẩm từ trang chi tiết vào giỏ hàng
function addDetailToCart() {
    const newItem = getDetailProductInfo();

    let cartItems = getCartItems();

    const index = isExistedInCart(newItem, cartItems);

    if (index >= 0) {
        cartItems[index].quantity =
            Number(cartItems[index].quantity) + newItem.quantity;
    } else {
        cartItems.push(newItem);
    }

    saveCartItems(cartItems);

    updateCartCount();

    alert('Đã thêm sản phẩm vào giỏ hàng!');
}
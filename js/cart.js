// Nguyễn Thị Thanh Trúc B2408891 + Lê Quân Hạo B2408847
const CART_KEY = 'cartItems';

// Lấy dữ liệu giỏ hàng từ LocalStorage
function getCartItems() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Lưu dữ liệu giỏ hàng vào LocalStorage
function saveCartItems(cartItems) {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
}

// Định dạng tiền Việt Nam
function formatCurrency(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0
    }).format(price);
}

// Chuyển giá dạng "110.000đ" thành số 110000
function getPriceNumber(priceText) {
    return Number(priceText.replace(/[^0-9]/g, ''));
}

// Tìm sản phẩm đã tồn tại trong giỏ hàng
function isExistedInCart(item, cartItems) {

    for (let i = 0; i < cartItems.length; i++) {

        let cartItem = cartItems[i];

        if (cartItem.id === item.id) {
            return i;
        }
    }

    return -1;
}



//Lấy thông tin sản phẩm từ HTML
function getProductInfo(button) {

    // Tìm article chứa nút được nhấn
    const productCard = button.closest('.product-card');

    // Lấy các thông tin bên trong article
    const id = productCard.querySelector(
        '.product-card__content p[hidden]'
    ).textContent.trim();

    const name = productCard.querySelector(
        '.product-card__name'
    ).textContent.trim();

    const priceText = productCard.querySelector(
        '.product-card__price'
    ).textContent.trim();

    // Trả về thông tin sản phẩm
    return {
        id: id,
        name: name,
        price: getPriceNumber(priceText),
        quantity: 1
    };
}


//Thêm sản phẩm vào giỏ hàng
function addToCart(button) {

    // Lấy thông tin sản phẩm từ HTML
    const newItem = getProductInfo(button);

    let cartItems = getCartItems();

    // Kiểm tra sản phẩm đã tồn tại chưa
    const index = isExistedInCart(newItem, cartItems);

    if (index >= 0) {

        // Nếu tồn tại thì tăng số lượng
        cartItems[index].quantity++;

    } else {

        // Nếu chưa tồn tại thì thêm sản phẩm
        cartItems.push(newItem);
    }

    // Lưu giỏ hàng
    saveCartItems(cartItems);

    // Cập nhật số lượng trên biểu tượng giỏ hàng
    updateCartCount();

    alert('Đã thêm sản phẩm vào giỏ hàng!');
}



//Cập nhật số lượng sản phẩm trên biểu tượng giỏ hàng
function updateCartCount() {

    const cartItems = getCartItems();

    let totalQuantity = 0;

    cartItems.forEach(item => {
        totalQuantity += Number(item.quantity);
    });

    const cartLink = document.querySelector(
        '.header-nav__cart'
    );

    if (cartLink) {

        let badge = cartLink.querySelector('.cart-count');

        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-count';
            cartLink.appendChild(badge);
        }

        badge.textContent = totalQuantity;
    }
}


//Hiển thị giỏ hàng
function showCart() {

    const cartBody = document.querySelector(
        '.cart__table--items tbody'
    );

    // Nếu không phải trang giỏ hàng thì kết thúc
    if (!cartBody) return;

    const cartItems = getCartItems();

    const cartHeading = document.querySelector(
        '.cart__items .cart__heading'
    );

    let total = 0;
    let totalQuantity = 0;

    // Xóa nội dung mẫu trong HTML
    cartBody.innerHTML = '';

    // Tính tổng số lượng sản phẩm
    cartItems.forEach(item => {
        totalQuantity += Number(item.quantity);
    });

    if (cartHeading) {
        cartHeading.textContent =
            `Sản phẩm trong giỏ hàng (${totalQuantity})`;
    }

    // Trường hợp giỏ hàng trống
    if (cartItems.length === 0) {

        const row = document.createElement('tr');
        const cell = document.createElement('td');

        // Gộp 5 cột thành 1
        cell.colSpan = 5;
        cell.className = 'cart__td';
        cell.textContent = 'Giỏ hàng của bạn đang trống!';

        // Thêm dòng vào bảng
        row.appendChild(cell);
        cartBody.appendChild(row);

    } else {

        // Duyệt qua từng sản phẩm
        cartItems.forEach(item => {

            const row = document.createElement('tr');

            const subtotal =
                Number(item.price) * Number(item.quantity);

            total += subtotal;

            // Tên sản phẩm
            const nameCell = document.createElement('td');
            nameCell.className = 'cart__td';
            nameCell.textContent = item.name;

            // Đơn giá
            const priceCell = document.createElement('td');
            priceCell.className = 'cart__td cart__td--nowrap';
            priceCell.textContent = formatCurrency(item.price);

            // Số lượng
            const quantityCell = document.createElement('td');
            quantityCell.className = 'cart__td';

            const quantityBox = document.createElement('div');
            quantityBox.className = 'cart__qty';

            // Nút giảm
            const decreaseButton = document.createElement('button');
            decreaseButton.type = 'button';
            decreaseButton.className = 'cart__btn cart__btn--qty';
            decreaseButton.textContent = '-';
            decreaseButton.dataset.action = 'decrease';
            decreaseButton.dataset.id = item.id;

            // Ô nhập số lượng
            const quantityInput = document.createElement('input');
            quantityInput.type = 'number';
            quantityInput.min = '1';
            quantityInput.value = item.quantity;
            quantityInput.className = 'cart__qty-input';
            quantityInput.dataset.id = item.id;

            // Nút tăng
            const increaseButton = document.createElement('button');
            increaseButton.type = 'button';
            increaseButton.className = 'cart__btn cart__btn--qty';
            increaseButton.textContent = '+';
            increaseButton.dataset.action = 'increase';
            increaseButton.dataset.id = item.id;

            quantityBox.append(
                decreaseButton,
                quantityInput,
                increaseButton
            );

            quantityCell.appendChild(quantityBox);

            // Thành tiền
            const subtotalCell = document.createElement('td');
            subtotalCell.className = 'cart__td cart__td--strong';
            subtotalCell.textContent = formatCurrency(subtotal);

            // Nút xóa
            const deleteCell = document.createElement('td');
            deleteCell.className = 'cart__td';

            const deleteButton = document.createElement('button');
            deleteButton.type = 'button';
            deleteButton.className = 'cart__btn cart__btn--outline';
            deleteButton.textContent = 'Xóa';
            deleteButton.dataset.action = 'delete';
            deleteButton.dataset.id = item.id;

            deleteCell.appendChild(deleteButton);

            // Đưa các ô vào dòng
            row.append(
                nameCell,
                priceCell,
                quantityCell,
                subtotalCell,
                deleteCell
            );

            cartBody.appendChild(row);
        });
    }

    // Cập nhật tổng tiền
    updateCartTotal(total);

    // Cập nhật số lượng trên header
    updateCartCount();
}


//Cập nhật tổng tiền
function updateCartTotal(total) {

    const summaryBody = document.querySelector(
        '.cart__table--summary tbody'
    );

    if (!summaryBody) return;

    summaryBody.innerHTML = '';

    const row = document.createElement('tr');
    row.className = 'cart__row cart__row--total';

    const titleCell = document.createElement('td');
    titleCell.className = 'cart__td';
    titleCell.textContent = 'Tổng tiền';

    const priceCell = document.createElement('td');
    priceCell.className = 'cart__td cart__td--right';
    priceCell.textContent = formatCurrency(total);

    row.append(titleCell, priceCell);
    summaryBody.appendChild(row);
}


//Cập nhật số lượng sản phẩm trong giỏ hàng
function changeQuantity(id, action) {

    let cartItems = getCartItems();

    const index = cartItems.findIndex(item => item.id === id);

    if (index === -1) return;

    if (action === 'increase') {

        cartItems[index].quantity++;

    } else if (action === 'decrease') {

        cartItems[index].quantity--;

        if (cartItems[index].quantity < 1) {
            cartItems[index].quantity = 1;
        }
    }


    saveCartItems(cartItems);

    showCart();
}


//Cập nhật số lượng sản phẩm trong giỏ hàng khi người dùng nhập trực tiếp
function updateQuantity(id, quantity) {

    let cartItems = getCartItems();

    const index = cartItems.findIndex(item => item.id === id);

    if (index === -1) return;

    quantity = Number(quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
        quantity = 1;
    }

    cartItems[index].quantity = quantity;

    saveCartItems(cartItems);

    showCart();
}

//Xóa 1 sản phẩm khỏi giỏ hàng
function deleteCartItem(id) {

    let cartItems = getCartItems();

    cartItems = cartItems.filter(item => item.id !== id);

    saveCartItems(cartItems);

    showCart();
}

//Xóa toàn bộ giỏ hàng
function clearCart() {

    if (!confirm('Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?')) {
        return;
    }

    saveCartItems([]);

    showCart();
}

//Cập nhật sự kiện cho giỏ hàng
function setupCartEvents() {

    // Bắt sự kiện click
    document.addEventListener('click', function(event) {

        // Thêm sản phẩm vào giỏ
        const addButton = event.target.closest('.product-card__button');

if (addButton) {

    // Nếu đang ở trang chi tiết sản phẩm
    if (addButton.id === 'add-cart') {
        addDetailToCart();
    }

    // Nếu đang ở trang danh sách sản phẩm
    else {
        addToCart(addButton);
    }

    return;
    }
      
    // Kiểm tra người dùng đã đăng nhập chưa
    function isLoggedIn() {
            return localStorage.getItem('currentUser') !== null;
    }

        // Tăng, giảm hoặc xóa sản phẩm
    const actionButton = event.target.closest('[data-action]');

    if (actionButton) {

        const id = actionButton.dataset.id;
        const action = actionButton.dataset.action;

        if (action === 'increase' || action === 'decrease') {
            changeQuantity(id, action);
        }

        if (action === 'delete') {
            deleteCartItem(id);
        }

        return;
    }

        // Xóa toàn bộ giỏ hàng
        if (event.target.closest('.cart__clear')) {
            clearCart();
        }

        // Đặt hàng
        if (event.target.closest('.cart__checkout')) {

            const cartItems = getCartItems();

            // 1. Giỏ hàng trống thì không cần đăng nhập
            if (cartItems.length === 0) {
                alert('Giỏ hàng đang trống!');
                return;
            }

            // 2. Chưa đăng nhập: báo lỗi rồi chuyển sang trang đăng nhập
            if (!isLoggedIn()) {
                alert('Bạn cần đăng nhập để đặt hàng!');
                window.location.href = '/pages/sign-in.html';
                return;
            }

            // 3. Đã đăng nhập: cho phép đặt hàng
            alert('Đã đặt hàng thành công!');
        }
    });

    // Bắt sự kiện thay đổi số lượng
    document.addEventListener('change', function(event) {

        if (event.target.matches('.cart__qty-input')) {

            updateQuantity(
                event.target.dataset.id,
                event.target.value
            );
        }
    });
}


// Thiết lập các sự kiện và hiển thị giỏ hàng khi trang được tải
function setup() {

    setupCartEvents();

    updateCartCount();

    showCart();
}

document.addEventListener('DOMContentLoaded', setup);
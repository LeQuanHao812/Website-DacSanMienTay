// const itemsBody = document.querySelector('.cart__table--items tbody');
// const itemsHeading = document.querySelector('.cart__items .cart__heading');
// const clearBtn = document.querySelector('.cart__clear');
// const checkoutBtn = document.querySelector('.cart__checkout');

// const totalRow = document.querySelector('.cart__row--total'); 
// const totalValue = totalRow.children[1];                      


// function parseMoney(text) {
//     return Number(text.replace(/[^0-9]/g, '')) || 0;
// }

// function formatMoney(number) {
//     return number.toLocaleString('vi-VN') + 'đ';
// }

// function getRow(elmt) {
//     while (elmt && elmt.tagName !== 'TR') {
//         elmt = elmt.parentElement;
//     }
//     return elmt;
// }

// function getItemRows() {
//     return itemsBody.querySelectorAll('tr:not(.cart__empty)');
// }

// function updateRow(row) {
//     const priceCell = row.children[1];
//     const qtyInput = row.querySelector('.cart__qty-input');
//     const minusBtn = row.querySelectorAll('.cart__btn--qty')[0];
//     const lineTotalCell = row.children[3];

//     let qty = parseInt(qtyInput.value, 10);
//     if (isNaN(qty) || qty < 1) {
//         qty = 1;
//     }
//     qtyInput.value = qty;

//     lineTotalCell.textContent = formatMoney(parseMoney(priceCell.textContent) * qty);

//     minusBtn.disabled = (qty <= 1);
// }

// function showEmptyRow() {
//     if (itemsBody.querySelector('.cart__empty')) return;

//     const tr = document.createElement('tr');
//     tr.className = 'cart__empty';

//     const td = document.createElement('td');
//     td.className = 'cart__td';
//     td.colSpan = 5;
//     td.style.textAlign = 'center';
//     td.textContent = 'Giỏ hàng của bạn đang trống.';

//     tr.appendChild(td);
//     itemsBody.appendChild(tr);
// }

// function updateCart() {
//     const rows = getItemRows();
//     let totalQty = 0;
//     let subtotal = 0;

//     rows.forEach(row => {
//         updateRow(row);
//         const qty = Number(row.querySelector('.cart__qty-input').value);
//         totalQty += qty;
//         subtotal += parseMoney(row.children[3].textContent);
//     });

//     const isEmpty = (rows.length === 0);
//     if (isEmpty) {
//         showEmptyRow();
//     }

//     itemsHeading.textContent = 'Sản phẩm trong giỏ hàng (' + totalQty + ')';
//     totalValue.textContent = formatMoney(subtotal);

//     clearBtn.disabled = isEmpty;
//     checkoutBtn.disabled = isEmpty;
// }

// itemsBody.addEventListener('click', function (evt) {
//     const btn = evt.target;
//     if (btn.tagName !== 'BUTTON') return;

//     const row = getRow(btn);
//     const qtyInput = row.querySelector('.cart__qty-input');
//     const label = btn.textContent.trim();

//     if (label === '+') {
//         qtyInput.value = (parseInt(qtyInput.value, 10) || 0) + 1;
//     } else if (label === '-') {
//         const current = parseInt(qtyInput.value, 10) || 1;
//         qtyInput.value = Math.max(1, current - 1);
//     } else if (label === 'Xóa') {
//         row.remove();
//     }

//     updateCart();
// }, false);

// itemsBody.addEventListener('change', function (evt) {
//     if (evt.target.classList.contains('cart__qty-input')) {
//         updateCart();
//     }
// }, false);

// clearBtn.addEventListener('click', function () {
//     if (confirm('Bạn có chắc muốn xóa tất cả sản phẩm trong giỏ hàng không?')) {
//         getItemRows().forEach(row => row.remove());
//         updateCart();
//     }
// }, false);

// checkoutBtn.addEventListener('click', function () {
//     if (getItemRows().length === 0) {
//         alert('Giỏ hàng đang trống, vui lòng chọn sản phẩm trước khi đặt hàng.');
//         return;
//     }

//     if (confirm('Xác nhận đặt hàng với tổng tiền ' + totalValue.textContent + '?')) {
//         alert('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Vị Phù Sa ❤️');
//         getItemRows().forEach(row => row.remove());
//         updateCart();
//     }
// }, false);

// document.addEventListener('DOMContentLoaded', updateCart, false);

// ========================================
// 1. CẤU HÌNH VÀ HÀM HỖ TRỢ
// ========================================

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
    return cartItems.findIndex(cartItem => cartItem.id === item.id);
}


// ========================================
// 2. LẤY THÔNG TIN SẢN PHẨM TỪ HTML
// ========================================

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

    const image = productCard.querySelector(
        '.product-card__img'
    ) || productCard.querySelector(
        '.product-card__banner__img1'
    );

    const meta = productCard.querySelectorAll(
        '.product-card__meta'
    );

    return {
        id: id,
        name: name,
        price: getPriceNumber(priceText),
        image: image ? image.getAttribute('src') : '',
        origin: meta[0] ? meta[0].textContent.trim() : '',
        specification: meta[1] ? meta[1].textContent.trim() : '',
        quantity: 1
    };
}


// ========================================
// 3. THÊM SẢN PHẨM VÀO GIỎ HÀNG
// ========================================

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


// ========================================
// 4. CẬP NHẬT SỐ LƯỢNG TRÊN HEADER
// ========================================

function updateCartCount() {

    const cartItems = getCartItems();

    let totalQuantity = 0;

    cartItems.forEach(item => {
        totalQuantity += Number(item.quantity);
    });

    const cartLink = document.querySelector(
        '.header-nav1 a[aria-label="Giỏ hàng"]'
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


// ========================================
// 5. HIỂN THỊ DANH SÁCH GIỎ HÀNG
// ========================================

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

        cell.colSpan = 5;
        cell.className = 'cart__td';
        cell.textContent = 'Giỏ hàng của bạn đang trống!';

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


// ========================================
// 6. CẬP NHẬT TỔNG TIỀN
// ========================================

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


// ========================================
// 7. TĂNG VÀ GIẢM SỐ LƯỢNG
// ========================================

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

//<<<<<<< HEAD
/*Đặt hàng
checkoutBtn.addEventListener('click', function () {
    if (getItemRows().length === 0) {
        alert('Giỏ hàng đang trống, vui lòng chọn sản phẩm trước khi đặt hàng.');*/
//=======
    saveCartItems(cartItems);

    showCart();
}


// ========================================
// 8. CẬP NHẬT SỐ LƯỢNG BẰNG INPUT
// ========================================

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


// ========================================
// 9. XÓA MỘT SẢN PHẨM
// ========================================

function deleteCartItem(id) {

    let cartItems = getCartItems();

    cartItems = cartItems.filter(item => item.id !== id);

    saveCartItems(cartItems);

    showCart();
}


// ========================================
// 10. XÓA TOÀN BỘ GIỎ HÀNG
// ========================================

function clearCart() {

    if (!confirm('Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?')) {
//>>>>>>> e650b21c483cbb1b47142d6651d3517634f5d11b
        return;
    }

    saveCartItems([]);

    showCart();
}


// ========================================
// 11. XỬ LÝ SỰ KIỆN
// ========================================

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

            if (cartItems.length === 0) {
                alert('Giỏ hàng đang trống!');
            } else {
                alert('Đã đặt hàng thành công!');
            }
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


// ========================================
// 12. KHỞI TẠO
// ========================================

function setup() {

    setupCartEvents();

    updateCartCount();

    showCart();
}

document.addEventListener('DOMContentLoaded', setup);
const itemsBody = document.querySelector('.cart__table--items tbody');
const itemsHeading = document.querySelector('.cart__items .cart__heading');
const clearBtn = document.querySelector('.cart__clear');
const checkoutBtn = document.querySelector('.cart__checkout');

const totalRow = document.querySelector('.cart__row--total'); 
const totalValue = totalRow.children[1];                      


function parseMoney(text) {
    return Number(text.replace(/[^0-9]/g, '')) || 0;
}

function formatMoney(number) {
    return number.toLocaleString('vi-VN') + 'đ';
}

function getRow(elmt) {
    while (elmt && elmt.tagName !== 'TR') {
        elmt = elmt.parentElement;
    }
    return elmt;
}

function getItemRows() {
    return itemsBody.querySelectorAll('tr:not(.cart__empty)');
}

function updateRow(row) {
    const priceCell = row.children[1];
    const qtyInput = row.querySelector('.cart__qty-input');
    const minusBtn = row.querySelectorAll('.cart__btn--qty')[0];
    const lineTotalCell = row.children[3];

    let qty = parseInt(qtyInput.value, 10);
    if (isNaN(qty) || qty < 1) {
        qty = 1;
    }
    qtyInput.value = qty;

    lineTotalCell.textContent = formatMoney(parseMoney(priceCell.textContent) * qty);

    minusBtn.disabled = (qty <= 1);
}

function showEmptyRow() {
    if (itemsBody.querySelector('.cart__empty')) return;

    const tr = document.createElement('tr');
    tr.className = 'cart__empty';

    const td = document.createElement('td');
    td.className = 'cart__td';
    td.colSpan = 5;
    td.style.textAlign = 'center';
    td.textContent = 'Giỏ hàng của bạn đang trống.';

    tr.appendChild(td);
    itemsBody.appendChild(tr);
}

function updateCart() {
    const rows = getItemRows();
    let totalQty = 0;
    let subtotal = 0;

    rows.forEach(row => {
        updateRow(row);
        const qty = Number(row.querySelector('.cart__qty-input').value);
        totalQty += qty;
        subtotal += parseMoney(row.children[3].textContent);
    });

    const isEmpty = (rows.length === 0);
    if (isEmpty) {
        showEmptyRow();
    }

    itemsHeading.textContent = 'Sản phẩm trong giỏ hàng (' + totalQty + ')';
    totalValue.textContent = formatMoney(subtotal);

    clearBtn.disabled = isEmpty;
    checkoutBtn.disabled = isEmpty;
}

itemsBody.addEventListener('click', function (evt) {
    const btn = evt.target;
    if (btn.tagName !== 'BUTTON') return;

    const row = getRow(btn);
    const qtyInput = row.querySelector('.cart__qty-input');
    const label = btn.textContent.trim();

    if (label === '+') {
        qtyInput.value = (parseInt(qtyInput.value, 10) || 0) + 1;
    } else if (label === '-') {
        const current = parseInt(qtyInput.value, 10) || 1;
        qtyInput.value = Math.max(1, current - 1);
    } else if (label === 'Xóa') {
        row.remove();
    }

    updateCart();
}, false);

itemsBody.addEventListener('change', function (evt) {
    if (evt.target.classList.contains('cart__qty-input')) {
        updateCart();
    }
}, false);

clearBtn.addEventListener('click', function () {
    if (confirm('Bạn có chắc muốn xóa tất cả sản phẩm trong giỏ hàng không?')) {
        getItemRows().forEach(row => row.remove());
        updateCart();
    }
}, false);

//Đặt hàng
checkoutBtn.addEventListener('click', function () {
    if (getItemRows().length === 0) {
        alert('Giỏ hàng đang trống, vui lòng chọn sản phẩm trước khi đặt hàng.');
        return;
    }

    if (confirm('Xác nhận đặt hàng với tổng tiền ' + totalValue.textContent + '?')) {
        alert('Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Vị Phù Sa ❤️');
        getItemRows().forEach(row => row.remove());
        updateCart();
    }
}, false);

document.addEventListener('DOMContentLoaded', updateCart, false);
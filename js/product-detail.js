function changeQuantity(amount) {
    const quantityInput = document.getElementById("quantity");

    let quantity = parseInt(quantityInput.value) || 1;
    quantity += amount;

    if(quantity < 1) {
        quantity = 1;
    }

    quantityInput.value = quantity;
}
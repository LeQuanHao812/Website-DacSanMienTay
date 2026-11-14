document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const nameInput = document.getElementById("name");
    const nameError = document.getElementById("nameError");
    const contactInput = document.getElementById("email");
    const contactError = document.getElementById("contactError");
    const formResult = document.getElementById("formResult");

    nameInput.addEventListener("input", function () {
        nameError.textContent = "";
        nameInput.classList.remove("is-invalid");
    });

    contactInput.addEventListener("input", function () {
        contactError.textContent = "";
        contactInput.classList.remove("is-invalid");
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        formResult.textContent = "";
        formResult.className = "contact-form__result";

        const nameValue = nameInput.value.trim();
        const contactValue = contactInput.value.trim();

        if (nameValue === "") {
            nameError.textContent = "Vui lòng nhập họ và tên của bạn.";
            nameInput.classList.add("is-invalid");
            nameInput.focus();
            return;
        }

        if (nameValue.length < 2) {
            nameError.textContent = "Họ và tên phải có ít nhất 2 ký tự.";
            nameInput.classList.add("is-invalid");
            nameInput.focus();
            return;
        }

        const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
        if (nameRegex.test(nameValue) === false) {
            nameError.textContent = "Họ và tên không được chứa số hoặc ký tự đặc biệt.";
            nameInput.classList.add("is-invalid");
            nameInput.focus();
            return;
        }

        if (contactValue === "") {
            contactError.textContent = "Vui lòng nhập Email hoặc Số điện thoại.";
            contactInput.classList.add("is-invalid");
            contactInput.focus();
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^0\d{9,10}$/;

        const isEmailValid = emailRegex.test(contactValue);
        const isPhoneValid = phoneRegex.test(contactValue);

        if (isEmailValid === false && isPhoneValid === false) {
            contactError.textContent = "Vui lòng nhập đúng định dạng Email hoặc Số điện thoại hợp lệ.";
            contactInput.classList.add("is-invalid");
            contactInput.focus();
            return;
        }

        formResult.textContent = "Cảm ơn " + nameValue + "! Tin nhắn của bạn đã được gửi thành công.";
        formResult.classList.add("contact-form__result--success");
        
        form.reset();
    });
});
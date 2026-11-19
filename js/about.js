document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const nameInput = document.getElementById("name");
    const nameError = document.getElementById("nameError");
    const contactInput = document.getElementById("email") || document.getElementById("contact");
    const contactError = document.getElementById("contactError");
    const messageInput = document.getElementById("message");
    const messageError = document.getElementById("messageError");
    const formResult = document.getElementById("formResult");

    function getTrimmedValue(element) {
        if (element && typeof element.value === "string") {
            return element.value.trim();
        } else {
            return "";
        }
    }

    function showError(inputElement, errorElement, message, shouldFocus) {
        if (errorElement) {
            errorElement.textContent = message;
        }
        if (inputElement) {
            inputElement.classList.add("is-invalid", "error");
            if (shouldFocus && typeof inputElement.focus === "function") {
                inputElement.focus();
            }
        }
    }

    function clearError(inputElement, errorElement) {
        if (errorElement) {
            errorElement.textContent = "";
        }
        if (inputElement) {
            inputElement.classList.remove("is-invalid", "error");
        }
    }

    function validateName(nameValue, shouldFocus) {
        const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;

        if (nameValue === "") {
            showError(nameInput, nameError, "Vui lòng nhập họ và tên của bạn.", shouldFocus);
            return false;
        } else if (nameValue.length < 2) {
            showError(nameInput, nameError, "Họ và tên phải có ít nhất 2 ký tự.", shouldFocus);
            return false;
        } else if (nameRegex.test(nameValue) === false) {
            showError(nameInput, nameError, "Họ và tên không được chứa số hoặc ký tự đặc biệt.", shouldFocus);
            return false;
        } else {
            clearError(nameInput, nameError);
            return true;
        }
    }

    function checkValidEmail(value) {
        const atIndex = value.indexOf("@");
        const dotIndex = value.lastIndexOf(".");

        if (atIndex <= 0) {
            return false;
        } else if (dotIndex <= atIndex + 1) {
            return false;
        } else if (dotIndex === value.length - 1) {
            return false;
        } else if (value.indexOf(" ") !== -1) {
            return false;
        } else {
            return true;
        }
    }

    function checkValidPhone(value) {
        const digitsOnlyRegex = /^0[0-9]{9,10}$/;

        if (digitsOnlyRegex.test(value)) {
            return true;
        } else {
            return false;
        }
    }

    function validateContact(contactValue, shouldFocus) {
        const isEmailValid = checkValidEmail(contactValue);
        const isPhoneValid = checkValidPhone(contactValue);

        if (contactValue === "") {
            showError(contactInput, contactError, "Vui lòng nhập Email hoặc Số điện thoại.", shouldFocus);
            return false;
        } else if (isEmailValid === false && isPhoneValid === false) {
            showError(contactInput, contactError, "Vui lòng nhập đúng định dạng Email hoặc Số điện thoại hợp lệ.", shouldFocus);
            return false;
        } else {
            clearError(contactInput, contactError);
            return true;
        }
    }

    function validateMessage(messageValue, shouldFocus) {
        if (messageValue === "") {
            showError(messageInput, messageError, "Vui lòng nhập nội dung lời nhắn.", shouldFocus);
            return false;
        } else {
            clearError(messageInput, messageError);
            return true;
        }
    }

    function buildFormData(nameValue, contactValue, messageValue) {
        return {
            fullName: nameValue,
            contactInfo: contactValue,
            message: messageValue
        };
    }

    function handleSuccess(formDataObject) {
        console.log("Dữ liệu form dưới dạng Object:", formDataObject);

        if (formResult) {
            formResult.textContent = "Cảm ơn " + formDataObject.fullName + "! Tin nhắn của bạn đã được gửi thành công.";
            formResult.className = "contact-form__result contact-form__result--success";
        }

        if (form && typeof form.reset === "function") {
            form.reset();
        }
    }

    function bindFieldEvents(inputElement, errorElement, validatorFn) {
        if (inputElement) {
            inputElement.addEventListener("focusout", function () {
                const value = getTrimmedValue(inputElement);
                validatorFn(value, false);
            });

            inputElement.addEventListener("input", function () {
                clearError(inputElement, errorElement);
            });
        }
    }

    bindFieldEvents(nameInput, nameError, validateName);
    bindFieldEvents(contactInput, contactError, validateContact);
    bindFieldEvents(messageInput, messageError, validateMessage);

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (formResult) {
                formResult.textContent = "";
                formResult.className = "contact-form__result";
            }

            const nameValue = getTrimmedValue(nameInput);
            const contactValue = getTrimmedValue(contactInput);
            const messageValue = getTrimmedValue(messageInput);

            const isNameValid = validateName(nameValue, true);
            if (isNameValid === false) {
                return;
            }

            const isContactValid = validateContact(contactValue, true);
            if (isContactValid === false) {
                return;
            }

            const isMessageValid = validateMessage(messageValue, true);
            if (isMessageValid === false) {
                return;
            }

            const formDataObject = buildFormData(nameValue, contactValue, messageValue);
            handleSuccess(formDataObject);
        });
    }
});
function validateLogin(form) {
    const email = form.user_mail.value;
    const password = form.user_password.value;

    const error1 = document.getElementById("error1");
    const error2 = document.getElementById("error2");
    error1.innerHTML = "";
    error2.innerHTML = "";

    let isValid = true;

    const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (email === "") {
        error1.innerHTML = "Email is required.";
        isValid = false;
    } else if (!regex.test(email)) {
        error1.innerHTML = "Please enter a valid email address.";
        isValid = false;
    }

    if (password === "") {
        error2.innerHTML = "Password is required.";
        isValid = false;
    } else if (password.length < 8) {
        error2.innerHTML = "Password must be at least 8 characters long.";
        isValid = false;
    } else if (password != password.trim()) {
        error2.innerHTML = "Password cannot have spaces.";
        isValid = false;
    } else if (!/^[\x20-\x7E\u00A0-\uFFFF]+$/.test(password)) {
        error2.innerHTML = "Password contains invalid characters.";
        isValid = false;
    }

    return isValid;
}
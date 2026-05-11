function validateForm() {

    // مسح الأخطاء القديمة
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("successMsg").textContent = "";

    let isValid = true;

    // التحقق من الاسم
    let name = document.getElementById("name").value;
    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required!";
        isValid = false;
    }

    // التحقق من الإيميل - Bonus
    let email = document.getElementById("email").value;
    if (email === "") {
        document.getElementById("emailError").textContent = "Email is required!";
        isValid = false;
    } else if (!email.endsWith("@azhar.adu.eg")) {
        document.getElementById("emailError").textContent = "Email must end with @azhar.adu.eg!";
        isValid = false;
    }

    // التحقق من الباسورد
    let password = document.getElementById("password").value;
    if (password === "") {
        document.getElementById("passwordError").textContent = "Password is required!";
        isValid = false;
    } else if (password.length < 8) {
        document.getElementById("passwordError").textContent = "Password must be at least 8 characters!";
        isValid = false;
    }

    // التحقق من الرسالة
    let message = document.getElementById("message").value;
    if (message === "") {
        document.getElementById("messageError").textContent = "Message is required!";
        isValid = false;
    }

    // لو كل حاجة تمام
    if (isValid) {
        document.getElementById("successMsg").textContent = "Message sent successfully!";
        document.getElementById("contactForm").reset();
    }
}
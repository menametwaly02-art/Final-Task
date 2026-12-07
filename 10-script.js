// ===== زرار الرسالة الترحيبية =====
var welcomeBtn = document.getElementById("welcomeBtn");
var welcomeMsg = document.getElementById("welcomeMsg");

welcomeBtn.onclick = function () {
    welcomeMsg.innerHTML = "أهلاً بيك في صفحة البحث! نورت الصفحة";
    welcomeMsg.style.display = "block";
};

// ===== زرار تغيير لون الخلفية =====
var colorBtn = document.getElementById("colorBtn");
var dark = false;

colorBtn.onclick = function () {
    dark = !dark;

    if (dark) {
        document.body.classList.add("dark");
        colorBtn.innerHTML = "رجّع اللون الأصلي";
    } else {
        document.body.classList.remove("dark");
        colorBtn.innerHTML = "تغيير لون الخلفية";
    }
};

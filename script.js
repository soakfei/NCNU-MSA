
const menuToggle = document.querySelector(".menu-toggle");  //從 HTML 文件中，找到第一個 class 為 menu-toggle 的元素，並將它存入 menuToggle 變數
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {  //點擊按鈕後執行的程式碼
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "關閉導覽選單" : "開啟導覽選單"
    );
});

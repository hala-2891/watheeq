document.addEventListener("DOMContentLoaded", function () {
    // تغيير صورة الغلاف عند تحميل صورة جديدة
    document.getElementById("upload-cover").addEventListener("change", function (event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                document.getElementById("book-cover").src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // زر حفظ التعديلات
    document.getElementById("save-button").addEventListener("click", function () {
        alert("تم حفظ التعديلات بنجاح! ✅");
    });
});
// دالة فتح/إغلاق قائمة الخيارات
function toggleOptions() {
    const menu = document.getElementById('optionsMenu');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

// دالة تعديل الكتاب
function editBook() {
    alert("تم فتح نافذة التعديل!");
}

// دالة حذف الكتاب
function deleteBook() {
    const confirmDelete = confirm("هل أنت متأكد من حذف الكتاب؟");
    if (confirmDelete) {
        alert("تم حذف الكتاب بنجاح!");
    }
}

// دالة لعرض الصورة بعد اختيارها
function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();

        reader.onload = function(e) {
            const image = document.getElementById('bookImage');
            image.src = e.target.result; // تغيير مصدر الصورة المعروضة
        };

        reader.readAsDataURL(file); // قراءة الملف كـ Data URL
    }
}

// دالة لعرض البيانات المدخلة من قبل المستخدم
function updateBookTitle() {
    const bookTitle = document.getElementById('bookTitle').value;
    document.getElementById('bookTitleDisplay').textContent = bookTitle || "اسم الكتاب هنا";
}

function updateIsbn() {
    const isbn = document.getElementById('isbn').value;
    document.getElementById('isbnDisplay').textContent = isbn || "أدخل ISBN";
}

// دالة لحفظ البيانات (مثال بسيط، يمكن تحسينه حسب الحاجة)
function saveData() {
    const bookTitle = document.getElementById('bookTitle').value;
    const isbn = document.getElementById('isbn').value;

    if (!bookTitle || !isbn) {
        alert("الرجاء إدخال جميع البيانات");
        return;
    }

    // يمكن إضافة كود لحفظ البيانات في قاعدة بيانات أو تخزين محلي
    alert("تم حفظ البيانات بنجاح!");
}
/* =========================================================
   إعدادات غرفة العمليات — هاد الملف الوحيد اللي بتعدّله
   ========================================================= */
window.OPSROOM_CONFIG = {

  /* 1) الصق إعدادات Firebase هون (من Project settings ← Your apps ← Config)
        طول ما هي null، الداشبورد بتشتغل بالوضع التجريبي على الجهاز بس. */
  firebase: null,
  /* مثال:
  firebase: {
    apiKey: "AIzaSy................",
    authDomain: "opsroom-xxxx.firebaseapp.com",
    projectId: "opsroom-xxxx",
    storageBucket: "opsroom-xxxx.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
  },
  */

  /* 2) إيميلات الدخول (لازم تكون نفس الإيميلات اللي بتعملها بـ Firebase Authentication
        ونفسها بملف firestore.rules) */
  users: {
    "manager@example.com": { name: "المدير", role: "admin" },  // المدير: صلاحيات كاملة + حذف
    "me@example.com":      { name: "اسمك هون", role: "staff" } // إنت: إضافة وتعديل
  },

  /* 3) مقدمة الدولة لأرقام الواتساب (970 فلسطين، 972 للأرقام الإسرائيلية) */
  countryCode: "970"
};

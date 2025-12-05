document.addEventListener('DOMContentLoaded', function () {
  // عناصر النموذج
  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const errorBox = document.getElementById('login-error');
  const rememberCheckbox = document.getElementById('remember-me'); // اختياري لو موجود

  // لو الصفحة ما فيها فورم بهذه الـ IDs نخرج بهدوء
  if (!form || !emailInput || !passwordInput) {
    return;
  }

  // بيانات تسجيل الدخول التجريبية (تقدر تغيرها وقت ما تحب)
  const DEMO_EMAIL = 'user@gamestore.com';
  const DEMO_PASSWORD = '123456';

  // تلميح في الكونسول عشان وقت المناقشة
  console.log(
    'Demo Login → Email: ' + DEMO_EMAIL + ' , Password: ' + DEMO_PASSWORD
  );

  // لو كان فيه إيميل محفوظ من قبل نرجّعه في الحقل
  const savedEmail = localStorage.getItem('loggedInUser');
  if (savedEmail) {
    emailInput.value = savedEmail;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // منع الإرسال العادي

    const email = (emailInput.value || '').trim();
    const password = (passwordInput.value || '').trim();

    // تنظيف رسالة الخطأ القديمة
    if (errorBox) {
      errorBox.textContent = '';
    }

    // تحقق من أن الحقول ليست فارغة
    if (!email || !password) {
      if (errorBox) {
        errorBox.textContent = 'يرجى إدخال البريد الإلكتروني وكلمة المرور.';
      } else {
        alert('يرجى إدخال البريد الإلكتروني وكلمة المرور.');
      }
      return;
    }

    // تحقق بسيط من صيغة الإيميل (مش قوي 100% بس يكفي للمشروع)
    const emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(email)) {
      if (errorBox) {
        errorBox.textContent = 'صيغة البريد الإلكتروني غير صحيحة.';
      } else {
        alert('صيغة البريد الإلكتروني غير صحيحة.');
      }
      return;
    }

    // مقارنة مع الحساب التجريبي
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      // نجاح تسجيل الدخول

      // حفظ الإيميل في localStorage (للعرض في الداشبورد أو تعبئته لاحقاً)
      localStorage.setItem('loggedInUser', email);

      // لو خيار "تذكرني" موجود ومختار نخزّن علامة
      if (rememberCheckbox && rememberCheckbox.checked) {
        localStorage.setItem('rememberLogin', '1');
      } else {
        localStorage.removeItem('rememberLogin');
      }

      // تحويل لصفحة الداشبورد التجريبية
      window.location.href = 'dashboard.html';
    } else {
      // خطأ في تسجيل الدخول
      if (errorBox) {
        errorBox.textContent = 'البريد الإلكتروني أو كلمة المرور غير صحيحة (تجريبي).';
      } else {
        alert('البريد الإلكتروني أو كلمة المرور غير صحيحة (تجريبي).');
      }
    }
  });
});

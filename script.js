document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');
    const tiltCard = document.getElementById('tiltCard');
    const serviceCards = document.querySelectorAll('.service-card');

    // 1. تغيير شكل الشريط العلوي عند التمرير
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. فتح وإغلاق القائمة في شاشات الهواتف
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // 3. تفعيل الرابط النشط في شريط التنقل
    links.forEach(link => {
        link.addEventListener('click', () => {
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            navLinks.classList.remove('open');
        });
    });

    // 4. تأثير حركة ثلاثية الأبعاد خفيفة على البطاقة الزجاجية (IT 24)
    if (tiltCard) {
        tiltCard.addEventListener('mousemove', (e) => {
            const rect = tiltCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        tiltCard.addEventListener('mouseleave', () => {
            tiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }

    // 5. التفاعل عند الضغط على بطاقات الخدمات (جاهزة للربط بالصفحات القادمة)
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const targetPage = card.getAttribute('data-target');
            // حالياً يعرض إشعاراً حتى نبني الصفحات التالية ونربطها
            showToast(`سيتم الانتقال إلى صفحة (${card.querySelector('h3').textContent}) فور إنشائها!`);
        });
    });

    // دالة إشعار أنيقة أسفل الشاشة
    function showToast(message) {
        let toast = document.createElement('div');
        toast.textContent = message;
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '25px',
            left: '25px',
            background: '#1e1d1a',
            color: '#e5c465',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            padding: '12px 22px',
            borderRadius: '10px',
            fontWeight: '700',
            fontSize: '0.92rem',
            zIndex: '2000',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
            transition: 'opacity 0.3s ease'
        });
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 2800);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const studentIdInput = document.getElementById('studentId');
    const errorMsg = document.getElementById('errorMsg');

    // إخفاء رسالة الخطأ بمجرد بدء الطالب في الكتابة
    studentIdInput.addEventListener('input', () => {
        errorMsg.classList.remove('show');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const studentId = studentIdInput.value.trim();

        // التحقق من أن الحقل غير فارغ
        if (!studentId) {
            errorMsg.textContent = 'يرجى إدخال الرقم الجامعي للمتابعة';
            errorMsg.classList.add('show');
            studentIdInput.focus();
            return;
        }

        // حفظ الرقم الجامعي في ذاكرة المتصفح لاستخدامه في الصفحات التالية
        localStorage.setItem('ust_it24_student_id', studentId);

        // تغيير نص الزر لإعطاء استجابة فورية قبل الانتقال
        const submitBtn = loginForm.querySelector('.login-submit-btn');
        submitBtn.textContent = 'جاري الدخول...';
        submitBtn.disabled = true;

        setTimeout(() => {
            // التوجيه إلى صفحة المواد الدراسية (سنبنيها في الخطوة القادمة)
            window.location.href = 'courses.html';
        }, 500);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // ================= 1. كود الصفحة الرئيسية (index.html) =================
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');
    const tiltCard = document.getElementById('tiltCard');
    const serviceCards = document.querySelectorAll('.service-card');

    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    }

    links.forEach(link => {
        link.addEventListener('click', () => {
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            if (navLinks) navLinks.classList.remove('open');
        });
    });

    if (tiltCard) {
        tiltCard.addEventListener('mousemove', (e) => {
            const rect = tiltCard.getBoundingClientRect();
            const rotateX = (((e.clientY - rect.top) - rect.height / 2) / (rect.height / 2)) * -6;
            const rotateY = (((e.clientX - rect.left) - rect.width / 2) / (rect.width / 2)) * 6;
            tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        tiltCard.addEventListener('mouseleave', () => {
            tiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
    }

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    });

    // ================= 2. كود صفحة تسجيل الدخول (login.html) =================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        const studentNameInput = document.getElementById('studentName');
        const studentIdInput = document.getElementById('studentId');
        const errorMsg = document.getElementById('errorMsg');

        [studentNameInput, studentIdInput].forEach(input => {
            if (input) {
                input.addEventListener('input', () => errorMsg.classList.remove('show'));
            }
        });

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const studentName = studentNameInput ? studentNameInput.value.trim() : '';
            const studentId = studentIdInput ? studentIdInput.value.trim() : '';

            if (!studentName || !studentId) {
                errorMsg.textContent = 'يرجى إدخال اسمك ورقمك الجامعي للمتابعة';
                errorMsg.classList.add('show');
                return;
            }

            // حفظ الاسم والرقم الجامعي لعرضهما في لوحة الطالب
            localStorage.setItem('ust_it24_student_name', studentName);
            localStorage.setItem('ust_it24_student_id', studentId);

            window.location.href = 'dashboard.html';
        });
    }

    // ================= 3. كود لوحة الطالب (dashboard.html) =================
    const topbarUserName = document.getElementById('topbarUserName');
    const welcomeUserName = document.getElementById('welcomeUserName');
    if (topbarUserName || welcomeUserName) {
        const savedName = localStorage.getItem('ust_it24_student_name');
        const savedId = localStorage.getItem('ust_it24_student_id');

        // إذا لم يقم الطالب بتسجيل الدخول، يعيده لصفحة الدخول
        if (!savedName && !savedId) {
            window.location.href = 'login.html';
            return;
        }

        // عرض اسم الطالب المسجل في الترحيب وفي الأعلى
        if (topbarUserName) topbarUserName.textContent = savedName;
        if (welcomeUserName) welcomeUserName.textContent = savedName;

        const sidebarToggle = document.getElementById('sidebarToggle');
        const dashSidebar = document.getElementById('dashSidebar');
        if (sidebarToggle && dashSidebar) {
            sidebarToggle.addEventListener('click', () => dashSidebar.classList.toggle('open'));
        }

        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('ust_it24_student_name');
                localStorage.removeItem('ust_it24_student_id');
                window.location.href = 'login.html';
            });
        }
    }
});
// ضمان ظهور اسم الطالب في لوحة التحكم
const topUserEl = document.getElementById('topbarUserName');
const welcomeUserEl = document.getElementById('welcomeUserName');

if (topUserEl || welcomeUserEl) {
    const savedName = (localStorage.getItem('ust_it24_student_name') || '').trim();
    const savedId = (localStorage.getItem('ust_it24_student_id') || '').trim();
    const finalName = savedName || savedId || 'طالب IT 24';

    if (topUserEl) topUserEl.textContent = finalName;
    if (welcomeUserEl) welcomeUserEl.textContent = finalName;
}

document.querySelectorAll('.semester-card[data-semester]').forEach((card) => {
    card.addEventListener('click', () => {
        localStorage.setItem('ust_it24_selected_semester', card.dataset.semester);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. حفظ السمستر المختار من courses.html
    document.querySelectorAll('.semester-card[data-semester]').forEach((card) => {
        card.addEventListener('click', () => {
            localStorage.setItem('ust_it24_selected_semester', card.dataset.semester);
        });
    });

    // 2. تفعيل بطاقات المواد في صفحة السمستر الأول (semester1.html)
    const subjectCards = document.querySelectorAll('.semester-page .subject-card');
    if (subjectCards.length > 0) {
        subjectCards.forEach((card) => {
            const titleEl = card.querySelector('.subject-name');
            const metaEl = card.querySelector('.subject-meta');
            const actionEl = card.querySelector('.semester-action');

            // توحيد نص الزر للبطاقات التي تحمل "الكتاب الكامل للمادة"
            if (metaEl && metaEl.textContent.includes('الكتاب الكامل للمادة') && actionEl) {
                metaEl.textContent = 'الكتاب الكامل للمادة / فتح المادة';
                actionEl.textContent = 'فتح المادة';
            }

            // حفظ المادة المختارة عند الضغط عليها
            card.addEventListener('click', () => {
                const subjectName = titleEl ? titleEl.textContent.trim() : '';
                localStorage.setItem('ust_it24_current_subject', subjectName);
                localStorage.setItem('ust_it24_selected_semester', '1');
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const lecturesGrid = document.getElementById('lecturesGrid');
    if (!lecturesGrid) return;

    // تحديد مسار المجلد حسب اسم الصفحة المفتوحة
    const currentPage = window.location.pathname.split('/').pop().toLowerCase();

    const foldersMap = {
        'prog.html': 'books/pro',
        'math.html': 'books/math',
        'comp.html': 'books/comp'
    };

    const folderPath = foldersMap[currentPage];
    if (!folderPath) return;

    const arabicOrdinals = [
        'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة',
        'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة'
    ];

    let cardsHTML = '';

    for (let i = 1; i <= 10; i++) {
        cardsHTML += `
            <a href="${folderPath}/lec_${i}.pdf" target="_blank" rel="noopener" class="lecture-card">
                <div class="doc-icon">📄</div>
                <h3>المحاضرة ${arabicOrdinals[i - 1]}</h3>
                <span>Lecture ${i}</span>
            </a>
        `;
    }

    lecturesGrid.innerHTML = cardsHTML;
});

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-toggle, .hamburger, .nav-toggle, #menu-btn, #menuToggle, [aria-label*='menu' i], [aria-label*='قائمة']");
  const menu = document.querySelector(".nav-menu, .sidebar, .side-drawer, .drawer, nav ul, #navMenu, #sidebar");

  if (!btn || !menu) return;

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("open");
    menu.classList.toggle("active");
    menu.classList.toggle("show");
    if (menu.style.display === "block") {
      menu.style.display = "";
    } else if (getComputedStyle(menu).display === "none") {
      menu.style.display = "block";
    }
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
      menu.classList.remove("open", "active", "show");
      if (menu.style.display === "block") menu.style.display = "";
    }
  });
});

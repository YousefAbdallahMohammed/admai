// script.js

document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------
    // عناصر DOM الأساسية
    // -----------------------------------
    const loginScreen = document.getElementById('login-screen');
    const appStructure = document.getElementById('app-structure');
    const loginForm = document.getElementById('login-form');
    const pageContainer = document.getElementById('page-container');
    const navLinks = document.querySelectorAll('.main-nav li');
    const logoutBtn = document.getElementById('logout-btn');
    const genericDeleteModal = document.getElementById('generic-delete-modal');

    // -----------------------------------
    // وظائف التبديل بين الشاشات
    // -----------------------------------
    function showApp(pageName = 'dashboard') {
        loginScreen.style.display = 'none';
        appStructure.style.display = 'flex';
        loadPage(pageName);
    }

    function showLogin() {
        loginScreen.style.display = 'flex';
        appStructure.style.display = 'none';
        navLinks.forEach(li => li.classList.remove('active'));
    }

    // -----------------------------------
    // وظيفة تحميل محتوى الصفحة (Routing)
    // -----------------------------------
    function loadPage(pageName) {
        const template = document.getElementById(`${pageName}-template`);
        
        navLinks.forEach(li => li.classList.remove('active'));
        const currentNav = document.querySelector(`.main-nav li[data-page="${pageName}"]`);
        if (currentNav) {
            currentNav.classList.add('active');
        }

        if (template) {
            pageContainer.innerHTML = template.innerHTML;
            initializePageFunctions(pageName);
        } else {
            pageContainer.innerHTML = '<div class="page-content"><h2>Page Not Found</h2><p>The requested page content could be loaded.</p></div>';
        }
    }

    // -----------------------------------
    // إدارة أحداث التنقل وتسجيل الدخول
    // -----------------------------------
    navLinks.forEach(li => {
        const pageName = li.getAttribute('data-page');
        if (pageName && pageName !== 'logout') {
            li.addEventListener('click', (e) => {
                e.preventDefault();
                loadPage(pageName);
            });
        }
    });

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showApp('dashboard'); 
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showLogin();
        });
    }

    // -----------------------------------
    // وظيفة عامة لفتح/إغلاق أي Modal
    // -----------------------------------
    function setupModal(triggerId, modalId, formId = null) {
        const trigger = document.getElementById(triggerId);
        const modal = document.getElementById(modalId);
        
        if (trigger && modal) {
            trigger.addEventListener('click', () => {
                modal.style.display = 'block';
            });

            const hideModal = () => {
                modal.style.display = 'none';
            };
            
            // إغلاق عند النقر على (X) أو (Cancel)
            modal.querySelectorAll('.close, .btn-primary[style*="background-color: #6c757d"], #cancel-delete-btn').forEach(closer => {
                 closer.addEventListener('click', hideModal);
            });

            // إغلاق عند النقر خارج الـ Modal
            window.addEventListener('click', (event) => {
                if (event.target === modal) {
                    hideModal();
                }
            });
            
            // معالجة إرسال النموذج (لجميع نماذج الإضافة والحفظ)
            if (formId) {
                const form = document.getElementById(formId);
                if (form) {
                    form.addEventListener('submit', (e) => {
                        e.preventDefault(); // منع الإرسال الافتراضي
                        
                        // تحقق بسيط لكلمات المرور للمسؤول والمدرب
                        if (formId === 'add-admin-form' || formId === 'add-instructor-form') {
                            const passwordInput = form.querySelector('input[type="password"]:nth-last-child(2)');
                            const confirmInput = form.querySelector('input[type="password"]:last-child');
                            
                            if (passwordInput && confirmInput && passwordInput.value !== confirmInput.value) {
                                alert('❌ كلمة المرور وتأكيدها غير متطابقين!');
                                return;
                            }
                        }
                        
                        alert(`✅ تمت عملية الإضافة/الحفظ بنجاح!`);
                        form.reset();
                        hideModal();
                    });
                }
            }
        }
    }
    
    // -----------------------------------
    // وظيفة إدارة الحذف العام (للطالب/المدرب/المادة/الجلسة)
    // -----------------------------------
    function setupDeleteHandlers(containerSelector, deleteButtonClass, entityName) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        container.addEventListener('click', (e) => {
            if (e.target.classList.contains(deleteButtonClass)) {
                
                const deleteMessage = document.getElementById('delete-modal-message');
                const confirmBtn = document.getElementById('confirm-delete-btn');
                
                deleteMessage.textContent = `Are you sure you want to delete this ${entityName}?`;
                genericDeleteModal.style.display = 'block';

                // لإزالة أي معالجات سابقة من زر التأكيد
                confirmBtn.replaceWith(confirmBtn.cloneNode(true));
                const newConfirmBtn = document.getElementById('confirm-delete-btn');

                newConfirmBtn.addEventListener('click', () => {
                    alert(`✅ تم حذف الـ ${entityName} بنجاح!`);
                    genericDeleteModal.style.display = 'none';
                });
            }
        });
    }

    // -----------------------------------
    // وظيفة لتفعيل أزرار عرض التفاصيل
    // -----------------------------------
    function setupViewButtons(buttonClass, message) {
        document.querySelectorAll(`.${buttonClass}`).forEach(btn => {
            btn.addEventListener('click', () => alert(message));
        });
    }

    // -----------------------------------
    // وظائف صفحات خاصة (Profile, Courses)
    // -----------------------------------

    function setupCourseDetailsButtons() {
        document.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                loadPage('course-details');
            });
        });
    }

    function handleProfilePage() {
        const personalInfoForm = document.getElementById('personal-info-form');
        const changePasswordForm = document.getElementById('change-password-form');

        if (personalInfoForm) {
            personalInfoForm.addEventListener('submit', (e) => {
                e.preventDefault(); 
                alert('✅ تم حفظ المعلومات الشخصية بنجاح!');
            });
        }

        if (changePasswordForm) {
            changePasswordForm.addEventListener('submit', (e) => {
                e.preventDefault(); 
                const newPassword = changePasswordForm.querySelector('input[placeholder="New Password"]').value;
                const confirmPassword = changePasswordForm.querySelector('input[placeholder="Password Confirmation"]').value;

                if (newPassword !== confirmPassword) {
                    alert('❌ كلمة المرور الجديدة وتأكيدها غير متطابقين!');
                    return;
                }
                alert('✅ تم تحديث كلمة المرور بنجاح!');
                changePasswordForm.reset(); 
            });
        }
    }

    function handleCourseDetailsPage() {
        // تهيئة Modals الإضافة والحفظ
        setupModal('start-round-btn', 'start-round-modal', 'start-round-form');
        setupModal('add-material-btn', 'add-material-modal', 'add-material-form');
        
        // تفعيل أزرار داخل تفاصيل الدورة
        setupViewButtons('edit-course-btn', 'Opening Course Edit Modal...');
        setupViewButtons('edit-session-btn', 'Opening Session Edit Modal...');
        setupViewButtons('view-material-btn', 'Downloading/Viewing Material...');
        
        // تفعيل أزرار الحذف الخاصة بتفاصيل الدورة
        document.getElementById('delete-course-btn').addEventListener('click', () => {
             document.getElementById('delete-course-modal').style.display = 'block';
        });
        document.getElementById('confirm-delete-course-btn').addEventListener('click', () => {
            alert('✅ تم حذف الدورة بنجاح!');
            document.getElementById('delete-course-modal').style.display = 'none';
            loadPage('courses'); // الرجوع إلى قائمة الدورات
        });
        
        // تفعيل الإضافة والحذف والتعديل للجلسات والمواد داخل الصفحة
        setupViewButtons('add-session-in-course-btn', 'Opening Add Session Modal...'); // يمكن ربطها بـ add-session-modal
        setupDeleteHandlers('#sessions-tab-content', 'delete-session-btn', 'Session');
        setupDeleteHandlers('#materials-tab-content', 'delete-material-btn', 'Material');
        
        // تفعيل التبويبات
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabContents = {
            'Students': 'students-tab-content', // افتراضية - لا توجد في HTML
            'Sessions': 'sessions-tab-content',
            'Materials': 'materials-tab-content',
            'Previous Rounds': 'previous-rounds-tab-content' // افتراضية - لا توجد في HTML
        };
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.style.display = 'none';
                });
                
                const contentText = button.textContent.trim();
                const contentId = tabContents[contentText];
                
                const contentElement = document.getElementById(contentId);
                if (contentElement) {
                    contentElement.style.display = 'block';
                } else {
                    // رسالة تنبيه إذا لم يكن التبويب جاهزاً
                    alert(`Tab content for ${contentText} is not yet implemented.`);
                }
            });
        });
    }

    // -----------------------------------
    // دالة التهيئة الرئيسية
    // -----------------------------------
    function initializePageFunctions(pageName) {
        // 1. تهيئة Modals العامة
        setupModal('add-admin-btn', 'add-admin-modal', 'add-admin-form');
        setupModal('add-instructor-btn', 'add-instructor-modal', 'add-instructor-form');
        setupModal('add-course-btn', 'add-course-modal', 'add-course-form');
        setupModal('add-student-btn', 'add-student-modal', 'add-student-form');
        setupModal('add-session-btn', 'add-session-modal', 'add-session-form');

        // 2. معالجات الصفحات الخاصة
        if (pageName === 'dashboard' || pageName === 'courses') {
            setupCourseDetailsButtons();
        }
        
        if (pageName === 'profile') {
            handleProfilePage();
        }
        
        if (pageName === 'course-details') {
            handleCourseDetailsPage();
        }
        
        // 3. تفعيل أزرار العرض والحذف في قوائم البيانات
        if (pageName === 'students') {
            setupViewButtons('view-student-details-btn', 'Viewing Student Details...');
            setupDeleteHandlers('.page-content', 'delete-student-btn', 'Student');
        }
        
        if (pageName === 'instructors') {
            setupViewButtons('view-instructor-details-btn', 'Viewing Instructor Details...');
            setupDeleteHandlers('.page-content', 'delete-instructor-btn', 'Instructor');
        }

        if (pageName === 'sessions') {
            setupViewButtons('view-session-details-btn', 'Viewing Session Details...');
        }
        
        if (pageName === 'attendance') {
            setupViewButtons('attendance-action-btn', 'Opening Attendance Sheet...');
        }
        
        if (pageName === 'admins') {
            setupViewButtons('view-admin-details-btn', 'Viewing Admin Details...');
            setupDeleteHandlers('.page-content', 'delete-admin-btn', 'Admin');
        }
    }


    // ابدأ بعرض شاشة تسجيل الدخول عند تحميل الصفحة
    showLogin();
});
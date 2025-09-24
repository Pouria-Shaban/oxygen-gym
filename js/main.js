document.addEventListener('DOMContentLoaded', function() {
    
    // تابع throttle برای بهینه‌سازی
    function throttle(func, delay) {
        let timeout = null;
        let lastExecTime = 0;
        return function() {
            const context = this;
            const args = arguments;
            const currentTime = Date.now();
            
            if (currentTime - lastExecTime > delay) {
                func.apply(context, args);
                lastExecTime = currentTime;
            } else {
                clearTimeout(timeout);
                timeout = setTimeout(function() {
                    func.apply(context, args);
                    lastExecTime = currentTime;
                }, delay);
            }
        };
    }

    // 1. مدیریت کلیک روی دکمه ناوبری
    const navButton = document.querySelector('.nav-button');
    if (navButton) {
        navButton.addEventListener('click', function() {
            this.classList.toggle('change');
        });
    }

    // 2. مدیریت اسکرول برای ناوبری
    const handleNavScroll = throttle(function() {
        const position = window.scrollY || window.pageYOffset;
        const navMenu = document.querySelector('.nav-menu');
        
        if (navMenu) {
            if (position >= 200) {
                navMenu.classList.add('custom-navbar');
            } else {
                navMenu.classList.remove('custom-navbar');
            }
        }
    }, 100); // اجرا هر 100 میلی‌ثانیه

    window.addEventListener('scroll', handleNavScroll);

    // 3. مدیریت اسکرول برای بخش افتخارات 
    const handleAwardsScroll = throttle(function() {
        const position = window.scrollY || window.pageYOffset;
        const awardText = document.querySelector('.award-text');
        const awardImg = document.querySelector('.award-img');
        
        if (awardText && awardImg) {
            if (position >= 700) {
                awardText.classList.add('fromright');
                awardImg.classList.add('fromleft');
            } else {
                awardText.classList.remove('fromright');
                awardImg.classList.remove('fromleft');
            }
        }
    }, 100);

    window.addEventListener('scroll', handleAwardsScroll);

    // 4. مدیریت فیلتر گالری
    const galleryItems = document.querySelectorAll('.gallery-list-item');
    galleryItems.forEach(function(item) {
        item.addEventListener('click', function() {
            const value = this.getAttribute('data-filter');
            
            // مدیریت کلاس active
            galleryItems.forEach(i => i.classList.remove('active-item'));
            this.classList.add('active-item');
            
            // مدیریت نمایش فیلترها
            const allFilters = document.querySelectorAll('.filter');
            
            if (value === 'all') {
                allFilters.forEach(filter => {
                    filter.style.display = 'block';
                });
            } else {
                allFilters.forEach(filter => {
                    if (filter.classList.contains(value)) {
                        filter.style.display = 'block';
                    } else {
                        filter.style.display = 'none';
                    }
                });
            }
        });
    });

    // 5. مدیریت اسکرول برای کارت‌ها 
    const handleCardsScroll = throttle(function() {
        const position = window.scrollY || window.pageYOffset;
        const card1 = document.querySelector('.card-1');
        const card2 = document.querySelector('.card-2');
        const card3 = document.querySelector('.card-3');
        
        if (card1 && card2 && card3) {
            if (position >= 4400) {
                card1.classList.add('movefromright');
                card2.classList.add('movefrombottom');
                card3.classList.add('movefromleft');
            } else {
                card1.classList.remove('movefromright');
                card2.classList.remove('movefrombottom');
                card3.classList.remove('movefromleft');
            }
        }
    }, 100);

    window.addEventListener('scroll', handleCardsScroll);

});
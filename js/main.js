/* ===== 作品数据 ===== */
const portfolioData = [
    // 人像
    { id: 1, category: 'portrait', title: '午后光影', type: '人像写真',
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80' },
    { id: 2, category: 'portrait', title: '城市剪影', type: '人像写真',
      src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80' },
    { id: 3, category: 'portrait', title: '静谧', type: '人像写真',
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80' },
    // 风光
    { id: 4, category: 'landscape', title: '山巅之晨', type: '风光摄影',
      src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80' },
    { id: 5, category: 'landscape', title: '海岸线', type: '风光摄影',
      src: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80' },
    { id: 6, category: 'landscape', title: '林中晨曦', type: '风光摄影',
      src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80' },
    // 商业
    { id: 7, category: 'commercial', title: '产品静物', type: '商业摄影',
      src: 'https://images.unsplash.com/photo-1542379653-c3d56f2fb06c?w=600&q=80' },
    { id: 8, category: 'commercial', title: '空间美学', type: '商业摄影',
      src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80' },
    { id: 9, category: 'commercial', title: '品牌视觉', type: '商业摄影',
      src: 'https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=600&q=80' },
    // 街拍
    { id: 10, category: 'street', title: '雨夜东京', type: '街拍摄影',
      src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80' },
    { id: 11, category: 'street', title: '市井烟火', type: '街拍摄影',
      src: 'https://images.unsplash.com/photo-1517457215661-3fd86f146be1?w=600&q=80' },
    { id: 12, category: 'street', title: '路人', type: '街拍摄影',
      src: 'https://images.unsplash.com/photo-1511576661531-b34d7da5d0bb?w=600&q=80' },
];

/* ===== 渲染画廊 ===== */
function renderGallery(items) {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = items.map(item => `
        <div class="gallery-item" data-category="${item.category}">
            <img src="${item.src}" alt="${item.title}" loading="lazy">
            <div class="overlay">
                <h3>${item.title}</h3>
                <span>${item.type}</span>
            </div>
        </div>
    `).join('');
}

/* ===== 筛选功能 ===== */
function initFilters() {
    const filterBtns = document.getElementById('filterBtns');
    filterBtns.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        // 更新按钮状态
        filterBtns.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        const items = document.querySelectorAll('.gallery-item');

        items.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.classList.remove('hide');
            } else {
                item.classList.add('hide');
            }
        });
    });
}

/* ===== 导航栏滚动效果 ===== */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        navbar.classList.toggle('scrolled', currentScroll > 50);

        // 向下滚动时隐藏导航，向上时显示
        if (currentScroll > lastScroll && currentScroll > 72) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    });
}

/* ===== 汉堡菜单 ===== */
function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // 点击链接后关闭菜单
    navLinks.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        }
    });
}

/* ===== 联系表单 ===== */
function initForm() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = '发送中...';
        btn.disabled = true;

        // 模拟发送
        setTimeout(() => {
            btn.textContent = '✓ 消息已发送！';
            btn.style.background = '#166534';
            form.reset();

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 2500);
        }, 1200);
    });
}

/* ===== 滚动入场动画 (Intersection Observer) ===== */
function initScrollAnimations() {
    const cards = document.querySelectorAll('.service-card, .testimonial-card, .gallery-item, .about-image, .about-text');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(24px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(card);
    });
}

/* ===== 初始化 ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderGallery(portfolioData);
    initFilters();
    initNavbar();
    initHamburger();
    initForm();
    initScrollAnimations();
});

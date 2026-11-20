// ========================================
// TRANG SẢN PHẨM: LỌC - TÌM KIẾM - SẮP XẾP
// ----------------------------------------
// - Lọc theo nhóm (khối "Danh mục sản phẩm" bên trái)
// - Lọc theo loại từ URL: products.html?category=banh (menu "Sản phẩm" trên header)
// - Tìm kiếm theo tên / xuất xứ (ô tìm kiếm trên header), gõ không dấu vẫn tìm được
// - Sắp xếp theo giá hoặc tên
// Lưu ý: chỉ ẩn/hiện và đổi thứ tự các ô, KHÔNG đổi tên class
// vì cart.js đang đọc dữ liệu từ các class .product-card__...
// ========================================

(function () {

    // ========================================
    // 1. LẤY CÁC PHẦN TỬ HTML
    // ========================================

    const section = document.querySelector('.section2');

    // Không phải trang sản phẩm thì dừng
    if (!section) return;

    const groups = Array.from(section.querySelectorAll('.product-group'));
    const groupLinks = Array.from(document.querySelectorAll('.ds a[data-group]'));
    const categoryLinks = Array.from(document.querySelectorAll('.header-nav2__dropdown-menu a'));

    const searchInput = document.querySelector('.header-search__input');
    const searchButton = document.querySelector('.header-search__button');
    const sortSelect = document.getElementById('product-sort');
    const countText = document.getElementById('product-count');
    const emptyBox = document.getElementById('product-empty');
    const resetButton = document.getElementById('product-reset');

    // Tên hiển thị của từng loại (data-category)
    const CATEGORY_NAMES = {
        'banh': 'Bánh',
        'keo': 'Kẹo',
        'mut': 'Mứt',
        'kho-mam': 'Khô - mắm',
        'trai-cay-say': 'Trái cây sấy',
        'cha-lap-xuong': 'Chả & lạp xưởng'
    };


    // ========================================
    // 2. HÀM TIỆN ÍCH
    // ========================================

    // Bỏ dấu tiếng Việt + chữ thường: "Bánh Pía" -> "banh pia"
    function normalizeText(text) {
        return text
            .toLowerCase()
            .normalize('NFD')
            .replace(/[̀-ͯ]/g, '')
            .replace(/đ/g, 'd')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // "75.000đ" -> 75000
    function getPriceNumber(text) {
        return Number(text.replace(/[^0-9]/g, ''));
    }


    // ========================================
    // 3. ĐỌC DỮ LIỆU SẢN PHẨM TỪ HTML (1 lần)
    // ========================================

    const products = Array.from(section.querySelectorAll('.product-card')).map(function (card, index) {

        const name = card.querySelector('.product-card__name').textContent.trim();
        const metaText = Array.from(card.querySelectorAll('.product-card__meta'))
            .map(function (meta) { return meta.textContent; })
            .join(' ');

        return {
            card: card,
            group: card.closest('.product-group'),
            index: index,                               // thứ tự gốc trong HTML
            name: name,
            category: card.dataset.category || '',
            price: getPriceNumber(card.querySelector('.product-card__price').textContent),
            searchText: normalizeText(name + ' ' + metaText)  // tìm theo tên + xuất xứ + quy cách
        };
    });

    const TOTAL = products.length;


    // ========================================
    // 4. TRẠNG THÁI BỘ LỌC
    // ========================================

    const state = {
        group: 'all',       // id nhóm: BanhKeo, Mut, ... hoặc 'all'
        category: '',       // data-category: banh, keo, ... ('' = không lọc)
        keyword: '',        // từ khóa đã bỏ dấu
        sort: 'default'     // default | price-asc | price-desc | name-asc
    };

    // Các cách so sánh dùng để sắp xếp
    const SORTERS = {
        'default': function (a, b) { return a.index - b.index; },
        'price-asc': function (a, b) { return a.price - b.price || a.index - b.index; },
        'price-desc': function (a, b) { return b.price - a.price || a.index - b.index; },
        'name-asc': function (a, b) { return a.name.localeCompare(b.name, 'vi'); }
    };


    // ========================================
    // 5. KIỂM TRA 1 SẢN PHẨM CÓ KHỚP BỘ LỌC
    // ========================================

    function isMatch(product) {

        // Lọc theo nhóm
        if (state.group !== 'all' && product.group.id !== state.group) {
            return false;
        }

        // Lọc theo loại
        if (state.category && product.category !== state.category) {
            return false;
        }

        // Tìm kiếm: mọi từ trong từ khóa đều phải xuất hiện
        if (state.keyword) {
            const words = state.keyword.split(' ');
            const allFound = words.every(function (word) {
                return product.searchText.includes(word);
            });
            if (!allFound) return false;
        }

        return true;
    }


    // ========================================
    // 6. HIỂN THỊ LẠI DANH SÁCH
    // ========================================

    function render() {

        let visibleCount = 0;

        // 6.1 Ẩn / hiện từng ô
        products.forEach(function (product) {
            const show = isMatch(product);
            product.card.hidden = !show;
            if (show) visibleCount++;
        });

        // 6.2 Sắp xếp trong từng nhóm + ẩn nhóm rỗng
        groups.forEach(function (group) {

            const groupProducts = products
                .filter(function (product) { return product.group === group; })
                .sort(SORTERS[state.sort]);

            // appendChild di chuyển ô có sẵn xuống cuối -> ra đúng thứ tự mới
            groupProducts.forEach(function (product) {
                group.appendChild(product.card);
            });

            const hasVisible = groupProducts.some(function (product) {
                return !product.card.hidden;
            });
            group.hidden = !hasVisible;
        });

        // 6.3 Dòng đếm số lượng
        countText.textContent = buildCountText(visibleCount);

        // 6.4 Thông báo không tìm thấy
        emptyBox.hidden = visibleCount > 0;

        // 6.5 Đánh dấu mục danh mục đang chọn
        groupLinks.forEach(function (link) {
            const active = !state.category && link.dataset.group === state.group;
            link.classList.toggle('is-active', active);
            if (active) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        // 6.6 Ghi trạng thái lên URL (để tải lại trang / chia sẻ link vẫn giữ bộ lọc)
        updateURL();
    }

    function buildCountText(visibleCount) {

        let text = visibleCount === TOTAL
            ? TOTAL + ' sản phẩm'
            : 'Hiển thị ' + visibleCount + ' / ' + TOTAL + ' sản phẩm';

        if (state.category) {
            text += ' · Loại: ' + (CATEGORY_NAMES[state.category] || state.category);
        }

        if (searchInput && searchInput.value.trim()) {
            text += ' · Từ khóa: "' + searchInput.value.trim() + '"';
        }

        return text;
    }

    function updateURL() {

        const params = new URLSearchParams();

        if (state.category) params.set('category', state.category);
        if (searchInput && searchInput.value.trim()) params.set('q', searchInput.value.trim());
        if (state.sort !== 'default') params.set('sort', state.sort);

        const query = params.toString();
        const hash = state.group !== 'all' ? '#' + state.group : '';

        history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + hash);
    }


    // ========================================
    // 7. CÁC HÀNH ĐỘNG
    // ========================================

    // Chọn nhóm ở khối danh mục
    function selectGroup(groupId) {
        state.group = groupId;
        state.category = '';
        render();
        scrollToProducts();
    }

    // Chọn loại ở menu header
    function selectCategory(category) {
        state.category = category;
        state.group = 'all';
        render();
        scrollToProducts();
    }

    // Tìm kiếm
    function applySearch() {
        state.keyword = searchInput ? normalizeText(searchInput.value) : '';
        render();
    }

    // Xóa mọi bộ lọc
    function resetAll() {
        state.group = 'all';
        state.category = '';
        state.keyword = '';
        if (searchInput) searchInput.value = '';
        render();
    }

    // Cuộn tới khung sản phẩm nếu nó đang nằm ngoài màn hình (hay gặp trên điện thoại)
    function scrollToProducts() {
        const top = section.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.5) {
            section.scrollIntoView({ block: 'start' });
        }
    }


    // ========================================
    // 8. GẮN SỰ KIỆN
    // ========================================

    // 8.1 Khối danh mục bên trái
    groupLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            selectGroup(link.dataset.group);
        });
    });

    // 8.2 Menu "Sản phẩm" trên header: đang ở trang này thì lọc luôn, không tải lại trang
    categoryLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const url = new URL(link.href);
            if (url.pathname !== location.pathname) return;

            event.preventDefault();
            selectCategory(url.searchParams.get('category') || '');
        });
    });

    // 8.3 Ô tìm kiếm: gõ tới đâu lọc tới đó (đợi 250ms sau lần gõ cuối)
    if (searchInput) {

        let typingTimer;

        searchInput.addEventListener('input', function () {
            clearTimeout(typingTimer);
            typingTimer = setTimeout(applySearch, 250);
        });

        searchInput.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
                clearTimeout(typingTimer);
                applySearch();
                scrollToProducts();
            }
            if (event.key === 'Escape') {
                searchInput.value = '';
                applySearch();
            }
        });
    }

    if (searchButton) {
        searchButton.addEventListener('click', function () {
            applySearch();
            scrollToProducts();
        });
    }

    // 8.4 Sắp xếp
    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            state.sort = SORTERS[sortSelect.value] ? sortSelect.value : 'default';
            render();
        });
    }

    // 8.5 Nút "Xem tất cả sản phẩm"
    if (resetButton) {
        resetButton.addEventListener('click', resetAll);
    }


    // ========================================
    // 9. KHỞI TẠO TỪ URL
    // ========================================
    // Ví dụ: products.html?category=mut&q=dua&sort=price-asc#Mut

    function initFromURL() {

        const params = new URLSearchParams(location.search);

        const category = params.get('category') || '';
        if (CATEGORY_NAMES[category]) {
            state.category = category;
        }

        const keyword = params.get('q') || params.get('search') || '';
        if (keyword && searchInput) {
            searchInput.value = keyword;
            state.keyword = normalizeText(keyword);
        }

        const sort = params.get('sort') || 'default';
        if (SORTERS[sort]) {
            state.sort = sort;
            if (sortSelect) sortSelect.value = sort;
        }

        const hash = location.hash.slice(1);
        const isGroup = groups.some(function (group) { return group.id === hash; });
        if (isGroup && !state.category) {
            state.group = hash;
        }

        render();
    }

    initFromURL();

})();

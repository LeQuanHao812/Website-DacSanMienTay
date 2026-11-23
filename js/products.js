
function startProductPage() {

    // ==================================================
    // 1. LẤY CÁC PHẦN TỬ HTML CẦN SỬ DỤNG
    // ==================================================

    // Lấy khung chứa toàn bộ danh sách sản phẩm
    const section = document.querySelector('.section2');

    // Kiểm tra xem trang hiện tại có khung sản phẩm không
    // Nếu không có thì kết thúc hàm
    if (section === null) {
        return;
    }

    // Lấy tất cả các nhóm sản phẩm
    const groups = section.querySelectorAll('.product-group');

    // Lấy tất cả đường dẫn danh mục bên trái
    const groupLinks = document.querySelectorAll('.ds a[data-group]');

    // Lấy tất cả đường dẫn danh mục trong menu sản phẩm trên header
    const categoryLinks = document.querySelectorAll('.header-nav__dropdown-menu a');

    // Lấy ô chọn cách sắp xếp
    const sortSelect = document.getElementById('product-sort');

    // Lấy phần tử hiển thị số lượng sản phẩm
    const countText = document.getElementById('product-count');

    // Lấy phần tử thông báo không có sản phẩm
    const emptyBox = document.getElementById('product-empty');

    // Lấy nút xem tất cả sản phẩm
    const resetButton = document.getElementById('product-reset');


    // ==================================================
    // 2. KHAI BÁO DỮ LIỆU ÁNH XẠ DANH MỤC
    // ==================================================

    // Chuyển tên danh mục trên URL thành ID nhóm sản phẩm trong HTML
    const GROUP_BY_CATEGORY = {

        'banh': 'BanhKeo',
        'keo': 'BanhKeo',

        'cha-lap-xuong': 'ChaLapXuongMonMan',

        'mut': 'Mut',

        'kho-mam': 'KhoMam',

        'trai-cay-say': 'TraiCaySay'
    };


    // Chuyển ID nhóm sản phẩm trong HTML thành tên danh mục trên URL
    const CATEGORY_BY_GROUP = {

        'BanhKeo': 'banh',

        'ChaLapXuongMonMan': 'cha-lap-xuong',

        'Mut': 'mut',

        'KhoMam': 'kho-mam',

        'TraiCaySay': 'trai-cay-say'
    };


    // ==================================================
    // 3. ĐỌC DỮ LIỆU SẢN PHẨM TỪ HTML
    // ==================================================

    // Chuyển chuỗi giá tiền thành số
    // Ví dụ: "75.000đ" thành 75000
    function getPriceNumber(priceText) {

        // Xóa tất cả ký tự không phải chữ số
        const numberText = priceText.replace(/[^0-9]/g, '');

        // Chuyển chuỗi thành kiểu Number
        const priceNumber = Number(numberText);

        return priceNumber;
    }


    // Tạo mảng chứa thông tin của tất cả sản phẩm
    const products = [];

    // Lấy tất cả thẻ HTML chứa sản phẩm
    const cards = section.querySelectorAll('.product-card');


    // Duyệt qua từng thẻ sản phẩm
    for (let i = 0; i < cards.length; i++) {

        // Lấy thẻ HTML của sản phẩm hiện tại
        const card = cards[i];

        // Lấy tên sản phẩm
        const nameElement = card.querySelector('.product-card__name');

        const productName = nameElement.textContent.trim();


        // Lấy giá sản phẩm
        const priceElement = card.querySelector('.product-card__price');

        const productPrice = getPriceNumber(priceElement.textContent);


        // Tìm nhóm sản phẩm chứa thẻ sản phẩm hiện tại
        const productGroup = card.closest('.product-group');


        // Tạo object lưu thông tin sản phẩm
        const product = {

            // Lưu thẻ HTML của sản phẩm
            card: card,

            // Lưu nhóm sản phẩm chứa nó
            group: productGroup,

            // Lưu vị trí ban đầu của sản phẩm
            index: i,

            // Lưu tên sản phẩm
            name: productName,

            // Lưu giá sản phẩm dưới dạng số
            price: productPrice
        };


        // Thêm object sản phẩm vào mảng products
        products.push(product);
    }


    // Lưu tổng số lượng sản phẩm ban đầu
    const TOTAL = products.length;


    // ==================================================
    // 4. QUẢN LÝ TRẠNG THÁI BỘ LỌC
    // ==================================================

    // Lưu danh mục và cách sắp xếp hiện tại
    const state = {

        // 'all' nghĩa là đang xem tất cả sản phẩm
        group: 'all',

        // 'default' nghĩa là giữ thứ tự ban đầu
        sort: 'default'
    };


    // ==================================================
    // 5. KHAI BÁO CÁC CÁCH SẮP XẾP SẢN PHẨM
    // ==================================================

    const SORTERS = {

        // ----------------------------------------------
        // 5.1 Giữ thứ tự ban đầu
        // ----------------------------------------------

        'default': function (productA, productB) {

            return productA.index - productB.index;
        },


        // ----------------------------------------------
        // 5.2 Giá từ thấp đến cao
        // ----------------------------------------------

        'price-asc': function (productA, productB) {

            // So sánh giá của hai sản phẩm
            const priceDifference = productA.price - productB.price;

            // Nếu hai sản phẩm có giá khác nhau
            if (priceDifference !== 0) {
                return priceDifference;
            }

            // Nếu giá bằng nhau thì giữ thứ tự ban đầu
            return productA.index - productB.index;
        },


        // ----------------------------------------------
        // 5.3 Giá từ cao đến thấp
        // ----------------------------------------------

        'price-desc': function (productA, productB) {

            // So sánh giá theo chiều ngược lại
            const priceDifference = productB.price - productA.price;

            // Nếu hai sản phẩm có giá khác nhau
            if (priceDifference !== 0) {
                return priceDifference;
            }

            // Nếu giá bằng nhau thì giữ thứ tự ban đầu
            return productA.index - productB.index;
        },


        // ----------------------------------------------
        // 5.4 Tên sản phẩm theo thứ tự A đến Z
        // ----------------------------------------------

        'name-asc': function (productA, productB) {

            return productA.name.localeCompare(productB.name, 'vi');
        }
    };


    // ==================================================
    // 6. KIỂM TRA SẢN PHẨM CÓ THUỘC DANH MỤC ĐANG CHỌN
    // ==================================================

    function isMatch(product) {

        // Nếu đang xem tất cả sản phẩm
        if (state.group === 'all') {

            // Sản phẩm nào cũng được hiển thị
            return true;
        }


        // Lấy ID nhóm chứa sản phẩm hiện tại
        const productGroupId = product.group.id;


        // So sánh với ID danh mục đang được chọn
        if (productGroupId === state.group) {

            return true;
        }


        // Nếu không thuộc danh mục đang chọn
        return false;
    }


    // ==================================================
    // 7. TẠO NỘI DUNG HIỂN THỊ SỐ LƯỢNG SẢN PHẨM
    // ==================================================

    function buildCountText(visibleCount) {

        // Khởi tạo chuỗi thông báo
        let text = '';


        // Nếu số sản phẩm đang hiển thị bằng tổng số ban đầu
        if (visibleCount === TOTAL) {

            text = TOTAL + ' sản phẩm';
        }

        // Nếu đang hiển thị ít hơn tổng số sản phẩm
        else {

            text = 'Hiển thị ' + visibleCount + ' / ' + TOTAL + ' sản phẩm';
        }


        // Nếu người dùng đang chọn một danh mục cụ thể
        if (state.group !== 'all') {

            // Tìm nhóm sản phẩm theo ID đang chọn
            const selectedGroup = document.getElementById(state.group);

            // Lấy tiêu đề của nhóm sản phẩm
            const titleElement = selectedGroup.querySelector('.product-group__title');

            // Lấy nội dung tiêu đề
            const groupTitle = titleElement.textContent.trim();

            // Thêm tên danh mục vào thông báo
            text = text + ' · Danh mục: ' + groupTitle;
        }


        // Trả về chuỗi thông báo
        return text;
    }


    // ==================================================
    // 8. CẬP NHẬT ĐƯỜNG DẪN URL
    // ==================================================

    function updateURL() {

        // Tạo đối tượng để quản lý các tham số trên URL
        const params = new URLSearchParams();


        // Nếu đang chọn một danh mục cụ thể
        if (state.group !== 'all') {

            // Chuyển ID nhóm thành tên danh mục trên URL
            const category = CATEGORY_BY_GROUP[state.group];

            // Thêm tham số category vào URL
            params.set('category', category);
        }


        // Nếu đang sử dụng cách sắp xếp khác mặc định
        if (state.sort !== 'default') {

            // Thêm tham số sort vào URL
            params.set('sort', state.sort);
        }


        // Chuyển các tham số thành chuỗi
        const query = params.toString();


        // Tạo URL mới
        let newURL = location.pathname;

        // Nếu có tham số thì nối thêm dấu ? và chuỗi tham số
        if (query !== '') {

            newURL = newURL + '?' + query;
        }


        // Thay đổi URL mà không tải lại trang
        history.replaceState(null, '', newURL);
    }


    // ==================================================
    // 9. HÀM RENDER: CẬP NHẬT TOÀN BỘ GIAO DIỆN
    // ==================================================

    function render() {

        // ----------------------------------------------
        // 9.1 ẨN / HIỆN TỪNG SẢN PHẨM
        // ----------------------------------------------

        // Đếm số sản phẩm đang được hiển thị
        let visibleCount = 0;


        // Duyệt qua tất cả sản phẩm
        for (let i = 0; i < products.length; i++) {

            // Lấy object sản phẩm hiện tại
            const product = products[i];

            // Kiểm tra sản phẩm có thuộc danh mục đang chọn không
            const show = isMatch(product);


            // Nếu sản phẩm thuộc danh mục đang chọn
            if (show === true) {

                // Xóa thuộc tính display được thiết lập trực tiếp bằng JavaScript
                product.card.style.removeProperty('display');

                // Hiển thị thẻ sản phẩm
                product.card.hidden = false;

                // Tăng số lượng sản phẩm đang hiển thị
                visibleCount = visibleCount + 1;
            }

            // Nếu sản phẩm không thuộc danh mục đang chọn
            else {

                // Ẩn thẻ sản phẩm bằng thuộc tính hidden
                product.card.hidden = true;

                // Thiết lập display:none để đảm bảo sản phẩm bị ẩn
                product.card.style.display = 'none';
            }
        }


        // ----------------------------------------------
        // 9.2 SẮP XẾP SẢN PHẨM TRONG TỪNG NHÓM
        // ----------------------------------------------

        // Duyệt qua từng nhóm sản phẩm
        for (let g = 0; g < groups.length; g++) {

            // Lấy nhóm sản phẩm hiện tại
            const group = groups[g];


            // Tạo một mảng mới chỉ chứa sản phẩm thuộc nhóm hiện tại
            const groupProducts = products.filter(function (product) {

                // Chỉ lấy sản phẩm có group giống nhóm đang xét
                return product.group === group;
            });


            // Sắp xếp các sản phẩm trong nhóm
            groupProducts.sort(SORTERS[state.sort]);


            // Đánh dấu xem nhóm hiện tại có sản phẩm nào đang hiển thị không
            let hasVisible = false;


            // Duyệt qua các sản phẩm trong nhóm
            for (let i = 0; i < groupProducts.length; i++) {

                // Lấy thẻ HTML của sản phẩm
                const card = groupProducts[i].card;


                // Đưa thẻ sản phẩm vào nhóm theo thứ tự mới
                group.appendChild(card);


                // Kiểm tra sản phẩm có đang hiển thị không
                if (card.hidden === false) {

                    // Đánh dấu nhóm có ít nhất một sản phẩm đang hiển thị
                    hasVisible = true;
                }
            }


            // Nếu nhóm có sản phẩm đang hiển thị
            if (hasVisible === true) {

                // Hiển thị nhóm sản phẩm
                group.hidden = false;

                // Xóa display:none được thiết lập trực tiếp bằng JavaScript
                group.style.removeProperty('display');
            }

            // Nếu nhóm không có sản phẩm nào đang hiển thị
            else {

                // Ẩn nhóm sản phẩm
                group.hidden = true;

                // Thiết lập display:none
                group.style.display = 'none';
            }
        }


        // ----------------------------------------------
        // 9.3 CẬP NHẬT SỐ LƯỢNG SẢN PHẨM
        // ----------------------------------------------

        // Tạo nội dung thông báo dựa trên số lượng đang hiển thị
        const countMessage = buildCountText(visibleCount);

        // Đưa nội dung vào phần tử HTML
        countText.textContent = countMessage;


        // ----------------------------------------------
        // 9.4 HIỂN THỊ THÔNG BÁO KHI KHÔNG CÓ SẢN PHẨM
        // ----------------------------------------------

        // Nếu số lượng bằng 0 thì hiển thị thông báo
        // Nếu số lượng lớn hơn 0 thì ẩn thông báo
        emptyBox.hidden = (visibleCount > 0);


        // ----------------------------------------------
        // 9.5 ĐÁNH DẤU DANH MỤC ĐANG ĐƯỢC CHỌN
        // ----------------------------------------------

        // Duyệt qua tất cả đường dẫn danh mục bên trái
        for (let i = 0; i < groupLinks.length; i++) {

            // Lấy đường dẫn hiện tại
            const link = groupLinks[i];

            // Lấy ID danh mục được gắn trong thuộc tính data-group
            const linkGroupId = link.dataset.group;

            // Kiểm tra danh mục này có đang được chọn không
            const isActive = (linkGroupId === state.group);


            // Thêm hoặc xóa class is-active
            link.classList.toggle('is-active', isActive);


            // Nếu đây là danh mục đang được chọn
            if (isActive === true) {

                // Đánh dấu đường dẫn đang được chọn
                link.setAttribute('aria-current', 'true');
            }

            // Nếu đây không phải danh mục đang được chọn
            else {

                // Xóa thuộc tính đánh dấu
                link.removeAttribute('aria-current');
            }
        }


        // ----------------------------------------------
        // 9.6 CẬP NHẬT URL
        // ----------------------------------------------

        updateURL();
    }


    // ==================================================
    // 10. CÁC HÀM XỬ LÝ HÀNH ĐỘNG CỦA NGƯỜI DÙNG
    // ==================================================

    // Cuộn đến khung sản phẩm khi cần thiết
    function scrollToProducts() {

        // Lấy vị trí phía trên của khung sản phẩm so với màn hình
        const top = section.getBoundingClientRect().top;


        // Nếu khung sản phẩm nằm ngoài phần màn hình đang nhìn thấy
        if (top < 0 || top > window.innerHeight * 0.5) {

            // Cuộn trang đến khung sản phẩm
            section.scrollIntoView({
                block: 'start'
            });
        }
    }


    // Chọn một danh mục sản phẩm
    function selectGroup(groupId) {

        // Cập nhật danh mục đang được chọn
        state.group = groupId;

        // Cập nhật lại giao diện
        render();

        // Cuộn đến danh sách sản phẩm nếu cần
        scrollToProducts();
    }


    // Hiển thị lại tất cả sản phẩm
    function resetAll() {

        // Đưa trạng thái danh mục về tất cả sản phẩm
        state.group = 'all';

        // Cập nhật lại giao diện
        render();
    }


    // ==================================================
    // 11. GẮN SỰ KIỆN CHO CÁC PHẦN TỬ HTML
    // ==================================================

    // ----------------------------------------------
    // 11.1 SỰ KIỆN CLICK DANH MỤC BÊN TRÁI
    // ----------------------------------------------

    // Duyệt qua từng đường dẫn danh mục
    for (let i = 0; i < groupLinks.length; i++) {

        // Gắn sự kiện click cho đường dẫn hiện tại
        groupLinks[i].addEventListener('click', function (event) {

            // Ngăn trình duyệt chuyển đến vị trí có dấu #
            event.preventDefault();


            // Lấy ID nhóm từ thuộc tính data-group
            const selectedGroupId = this.dataset.group;


            // Chọn danh mục tương ứng
            selectGroup(selectedGroupId);
        });
    }


    // ----------------------------------------------
    // 11.2 SỰ KIỆN CLICK MENU SẢN PHẨM TRÊN HEADER
    // ----------------------------------------------

    // Duyệt qua từng đường dẫn danh mục trên header
    for (let i = 0; i < categoryLinks.length; i++) {

        // Gắn sự kiện click
        categoryLinks[i].addEventListener('click', function (event) {

            // Tạo đối tượng URL từ đường dẫn của link
            const url = new URL(this.href);


            // Kiểm tra đường dẫn có dẫn sang trang khác không
            if (url.pathname !== location.pathname) {

                // Nếu khác trang thì để trình duyệt chuyển trang bình thường
                return;
            }


            // Nếu vẫn ở trang hiện tại thì ngăn tải lại trang
            event.preventDefault();


            // Lấy tên danh mục từ tham số category trên URL
            const category = url.searchParams.get('category');


            // Chuyển tên danh mục thành ID nhóm HTML
            const selectedGroupId = GROUP_BY_CATEGORY[category] || 'all';


            // Chọn danh mục tương ứng
            selectGroup(selectedGroupId);
        });
    }


    // ----------------------------------------------
    // 11.3 SỰ KIỆN THAY ĐỔI CÁCH SẮP XẾP
    // ----------------------------------------------

    // Kiểm tra xem ô chọn cách sắp xếp có tồn tại không
    if (sortSelect !== null) {

        // Gắn sự kiện change
        sortSelect.addEventListener('change', function () {

            // Lấy giá trị người dùng vừa chọn
            const selectedSort = sortSelect.value;


            // Kiểm tra giá trị có nằm trong danh sách cách sắp xếp hợp lệ không
            if (SORTERS[selectedSort] !== undefined) {

                // Nếu hợp lệ thì cập nhật trạng thái
                state.sort = selectedSort;
            }

            // Nếu không hợp lệ
            else {

                // Trở về cách sắp xếp mặc định
                state.sort = 'default';
            }


            // Cập nhật lại giao diện
            render();
        });
    }


    // ----------------------------------------------
    // 11.4 SỰ KIỆN CLICK NÚT XEM TẤT CẢ
    // ----------------------------------------------

    // Kiểm tra nút xem tất cả có tồn tại không
    if (resetButton !== null) {

        // Gắn sự kiện click
        resetButton.addEventListener('click', resetAll);
    }


    // ==================================================
    // 12. ĐỌC BỘ LỌC TỪ URL KHI MỞ TRANG
    // ==================================================

    function initFromURL() {

        // Tạo đối tượng để đọc tham số trên URL
        const params = new URLSearchParams(location.search);


        // Lấy giá trị category trên URL
        const category = params.get('category');


        // Lấy nội dung phía sau dấu # trên URL
        const hash = location.hash.slice(1);


        // Nếu URL có category hợp lệ
        if (GROUP_BY_CATEGORY[category]) {

            // Chuyển category thành ID nhóm
            state.group = GROUP_BY_CATEGORY[category];
        }

        // Nếu không có category hợp lệ thì kiểm tra hash
        else if (CATEGORY_BY_GROUP[hash]) {

            // Sử dụng hash làm ID nhóm
            state.group = hash;
        }


        // Lấy cách sắp xếp trên URL
        // Nếu không có thì sử dụng default
        const sort = params.get('sort') || 'default';


        // Kiểm tra cách sắp xếp có hợp lệ không
        if (SORTERS[sort]) {

            // Cập nhật trạng thái sắp xếp
            state.sort = sort;


            // Nếu ô chọn cách sắp xếp tồn tại
            if (sortSelect !== null) {

                // Cập nhật giá trị hiển thị trên ô chọn
                sortSelect.value = sort;
            }
        }


        // Sau khi đọc xong URL, cập nhật giao diện
        render();
    }


    // ==================================================
    // 13. KHỞI TẠO TRANG SẢN PHẨM
    // ==================================================

    // Đọc bộ lọc từ URL và hiển thị giao diện ban đầu
    initFromURL();
}


// ==================================================
// 14. CHẠY CHƯƠNG TRÌNH
// ==================================================

startProductPage();

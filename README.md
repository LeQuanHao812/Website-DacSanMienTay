# Website-DacSanMienTay
hello

Product-detail js
// Lấy mã sản phẩm từ URL
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

// Lấy danh sách sản phẩm
const products = document.querySelectorAll('.product-detail');

// Lấy thông báo lỗi
const error = document.getElementById('product-error');

// Tìm sản phẩm theo mã
const selectedProduct = document.getElementById(productId);

// Kiểm tra sản phẩm
if (selectedProduct && selectedProduct.classList.contains('product-detail')) {
    selectedProduct.hidden = false;
} else {
    error.hidden = false;
}

CSS

    .main {
    display: grid;
    grid-template-columns: 1fr 1.4fr 0.8fr;
    grid-template-areas:
        "product product aside"
        "product product section4";
    gap: 20px;
}

.product-detail {
    grid-area: product;
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    grid-template-areas:
        "section1 section2"
        "section3 section3";
    gap: 20px;
}

.product-detail[hidden] {
    display: none !important;
}
HTML
<!-- SẢN PHẨM SP001: BÁNH PÍA SÓC TRĂNG -->
<div class="product-detail" id="SP001" hidden>

    <!-- Hình ảnh sản phẩm -->
    <section class="section1 box">
        <img
            class="main-image"
            src="/assets/images/bánh_pía1.jpg"
            alt="Bánh Pía Sóc Trăng"
        >
    </section>

    <!-- Thông tin sản phẩm -->
    <section class="section2 box">

        <div class="breadcrumb">
            <a href="/index.html">Trang chủ</a>
            <span>/</span>
            <a href="/pages/products.html?category=banh">Bánh đặc sản</a>
            <span>/</span>
            <span>Bánh Pía Sóc Trăng</span>
        </div>

        <h1>Bánh Pía Sóc Trăng</h1>

        <div class="line"></div>

        <div class="price">75.000đ</div>

        <h3 class="quick-title">THÔNG TIN NHANH</h3>

        <div class="details">
            <div class="detail-row">
                <strong>Mã sản phẩm:</strong>
                <span>SP001</span>
            </div>

            <div class="detail-row">
                <strong>Trạng thái:</strong>
                <span class="available">Còn hàng</span>
            </div>
        </div>

        <div class="purchase">
            <div class="quantity">
                <button type="button" onclick="changeQuantity(-1)">-</button>
                <input type="number" value="1" min="1">
                <button type="button" onclick="changeQuantity(1)">+</button>
            </div>

            <button class="add-cart" type="button" onclick="addToCart()">
                THÊM VÀO GIỎ HÀNG
            </button>
        </div>

    </section>

    <!-- Chi tiết sản phẩm -->
    <section class="section3 box">
        <h2>CHI TIẾT SẢN PHẨM</h2>

        <div class="detail-item">
            <strong>Xuất xứ</strong>
            <span>Sóc Trăng</span>
        </div>

        <div class="detail-item">
            <strong>Quy cách</strong>
            <span>4 cái/hộp</span>
        </div>

        <div class="detail-item">
            <strong>Thành phần</strong>
            <span>Trứng, đậu xanh, thịt</span>
        </div>

        <div class="detail-item">
            <strong>Bảo quản</strong>
            <span>Nơi khô ráo</span>
        </div>

        <div class="detail-item">
            <strong>Hạn sử dụng</strong>
            <span>1/1/2027</span>
        </div>
    </section>

</div>


<!-- SẢN PHẨM SP002: KẸO DỪA BẾN TRE -->
<div class="product-detail" id="SP002" hidden>

    <section class="section1 box">
        <img
            class="main-image"
            src="/assets/images/keo-dua1.jpg"
            alt="Kẹo Dừa Bến Tre"
        >
    </section>

    <section class="section2 box">

        <div class="breadcrumb">
            <a href="/index.html">Trang chủ</a>
            <span>/</span>
            <a href="/pages/products.html?category=keo">Kẹo đặc sản</a>
            <span>/</span>
            <span>Kẹo Dừa Bến Tre</span>
        </div>

        <h1>Kẹo Dừa Bến Tre</h1>

        <div class="line"></div>

        <div class="price">45.000đ</div>

        <h3 class="quick-title">THÔNG TIN NHANH</h3>

        <div class="details">
            <div class="detail-row">
                <strong>Mã sản phẩm:</strong>
                <span>SP002</span>
            </div>

            <div class="detail-row">
                <strong>Trạng thái:</strong>
                <span class="available">Còn hàng</span>
            </div>
        </div>

        <div class="purchase">
            <div class="quantity">
                <button type="button" onclick="changeQuantity(-1)">-</button>
                <input type="number" value="1" min="1">
                <button type="button" onclick="changeQuantity(1)">+</button>
            </div>

            <button class="add-cart" type="button" onclick="addToCart()">
                THÊM VÀO GIỎ HÀNG
            </button>
        </div>

    </section>

    <section class="section3 box">
        <h2>CHI TIẾT SẢN PHẨM</h2>

        <div class="detail-item">
            <strong>Xuất xứ</strong>
            <span>Bến Tre</span>
        </div>

        <div class="detail-item">
            <strong>Quy cách</strong>
            <span>300g/hộp</span>
        </div>

        <div class="detail-item">
            <strong>Thành phần</strong>
            <span>Nước cốt dừa, đường, mạch nha</span>
        </div>

        <div class="detail-item">
            <strong>Bảo quản</strong>
            <span>Nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp</span>
        </div>

        <div class="detail-item">
            <strong>Hạn sử dụng</strong>
            <span>6 tháng kể từ ngày sản xuất</span>
        </div>
    </section>

</div>


<!-- SẢN PHẨM SP003: KẸO CHUỐI MIỀN TÂY -->
<div class="product-detail" id="SP003" hidden>

    <section class="section1 box">
        <img
            class="main-image"
            src="/assets/images/keo-chuoi1.jpg"
            alt="Kẹo Chuối Miền Tây"
        >
    </section>

    <section class="section2 box">

        <div class="breadcrumb">
            <a href="/index.html">Trang chủ</a>
            <span>/</span>
            <a href="/pages/products.html?category=keo">Kẹo đặc sản</a>
            <span>/</span>
            <span>Kẹo Chuối Miền Tây</span>
        </div>

        <h1>Kẹo Chuối Miền Tây</h1>

        <div class="line"></div>

        <div class="price">40.000đ</div>

        <h3 class="quick-title">THÔNG TIN NHANH</h3>

        <div class="details">
            <div class="detail-row">
                <strong>Mã sản phẩm:</strong>
                <span>SP003</span>
            </div>

            <div class="detail-row">
                <strong>Trạng thái:</strong>
                <span class="available">Còn hàng</span>
            </div>
        </div>

        <div class="purchase">
            <div class="quantity">
                <button type="button" onclick="changeQuantity(-1)">-</button>
                <input type="number" value="1" min="1">
                <button type="button" onclick="changeQuantity(1)">+</button>
            </div>

            <button class="add-cart" type="button" onclick="addToCart()">
                THÊM VÀO GIỎ HÀNG
            </button>
        </div>

    </section>

    <section class="section3 box">
        <h2>CHI TIẾT SẢN PHẨM</h2>

        <div class="detail-item">
            <strong>Xuất xứ</strong>
            <span>Bến Tre</span>
        </div>

        <div class="detail-item">
            <strong>Quy cách</strong>
            <span>250g/túi</span>
        </div>

        <div class="detail-item">
            <strong>Thành phần</strong>
            <span>Chuối, đậu phộng, đường, gừng</span>
        </div>

        <div class="detail-item">
            <strong>Bảo quản</strong>
            <span>Nơi khô ráo, thoáng mát, tránh ánh nắng</span>
        </div>

        <div class="detail-item">
            <strong>Hạn sử dụng</strong>
            <span>3 tháng kể từ ngày sản xuất</span>
        </div>
    </section>

</div>

<!-- Thông báo lỗi -->
<p id="product-error" hidden>
    Không tìm thấy sản phẩm!
</p>
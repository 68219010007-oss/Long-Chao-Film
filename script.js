// =====================================
// LONG-CHAO-FILM
// CAMERA SHOP JAVASCRIPT
// =====================================

// ข้อมูลสินค้า
const products = [
    {
        id: 1,
        name: "Canon EOS R50",
        brand: "Canon",
        price: 25990,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
        description: "กล้อง Mirrorless สำหรับถ่ายภาพและวิดีโอ"
    },
    {
        id: 2,
        name: "Sony Alpha A6400",
        brand: "Sony",
        price: 29990,
        image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600",
        description: "กล้องสำหรับผู้รักการถ่ายภาพ"
    },
    {
        id: 3,
        name: "Nikon Z50",
        brand: "Nikon",
        price: 27990,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600",
        description: "กล้องถ่ายภาพดีไซน์ทันสมัย"
    },
    {
        id: 4,
        name: "Fujifilm X-T30",
        brand: "Fujifilm",
        price: 32990,
        image: "https://images.unsplash.com/photo-1519183071298-a2962be90b8e?w=600",
        description: "กล้องสำหรับผู้ชื่นชอบการถ่ายภาพ"
    }
];

// แปลงราคาเป็นเงินบาท
function money(price) {
    return price.toLocaleString("th-TH") + " บาท";
}

// ดึงข้อมูลตะกร้าสินค้า
function getCart() {
    return JSON.parse(localStorage.getItem("cameraCart")) || [];
}

// บันทึกข้อมูลตะกร้าสินค้า
function saveCart(cart) {
    localStorage.setItem("cameraCart", JSON.stringify(cart));
}

// สร้างการ์ดสินค้า
function productCard(item) {
    return `
        <div class="product-card">
            <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/600x400/f3f6fa/172b4d?text=Camera';"
            >

            <h3>${item.name}</h3>

            <p>${item.brand}</p>

            <p class="price">${money(item.price)}</p>

            <a class="btn" href="detail.html?id=${item.id}">
                รายละเอียด
            </a>

            <button class="btn" onclick="addCart(${item.id})">
                เพิ่มลงตะกร้า
            </button>
        </div>
    `;
}

// แสดงสินค้าหน้าแรก
function showFeatured() {
    const area = document.getElementById("featured-products");

    if (area) {
        area.innerHTML = products
            .slice(0, 3)
            .map(productCard)
            .join("");
    }
}

// เพิ่มสินค้าลงตะกร้า
function addCart(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    const cart = getCart();
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart(cart);

    alert("เพิ่มสินค้าเรียบร้อยแล้ว");
}

// ระบบค้นหาและกรองสินค้า
function showProducts() {
    const productList = document.getElementById("productList");

    if (!productList) return;

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    const keyword = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedBrand = categoryFilter
        ? categoryFilter.value
        : "all";

    const filteredProducts = products.filter(item => {

        const matchName = item.name
            .toLowerCase()
            .includes(keyword);

        const matchBrandName = item.brand
            .toLowerCase()
            .includes(keyword);

        const matchBrandFilter =
            selectedBrand === "all" ||
            item.brand === selectedBrand;

        return (matchName || matchBrandName) && matchBrandFilter;
    });

    if (filteredProducts.length > 0) {
        productList.innerHTML = filteredProducts
            .map(productCard)
            .join("");
    } else {
        productList.innerHTML = `
            <p style="text-align:center; grid-column:1/-1;">
                ไม่พบสินค้าที่ค้นหา
            </p>
        `;
    }
}

// เริ่มต้นระบบเมื่อโหลดหน้าเว็บ
document.addEventListener("DOMContentLoaded", function() {

    // แสดงสินค้าหน้าแรก
    showFeatured();

    // แสดงสินค้าทั้งหมด
    showProducts();

    // ระบบค้นหา
    const searchBox = document.getElementById("searchInput");

    if (searchBox) {
        searchBox.addEventListener("input", showProducts);
    }

    // ระบบกรองยี่ห้อ
    const brandFilter = document.getElementById("categoryFilter");

    if (brandFilter) {
        brandFilter.addEventListener("change", showProducts);
    }

});
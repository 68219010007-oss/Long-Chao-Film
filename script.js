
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

function money(price) {
    return price.toLocaleString("th-TH") + " บาท";
}

function getCart() {
    return JSON.parse(localStorage.getItem("cameraCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cameraCart", JSON.stringify(cart));
}

function productCard(item) {
    return `
        <div class="product-card">
            <img src="${item.image}" alt="${item.name}">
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

function showFeatured() {
    const area = document.getElementById("featured-products");

    if (area) {
        area.innerHTML = products.slice(0, 3).map(productCard).join("");
    }
}

function addCart(id) {
    const product = products.find(p => p.id === id);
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

showFeatured();

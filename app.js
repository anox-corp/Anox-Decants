// --- 1. INITIALIZATION & RENDERING ---
let cart = [];

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
});

function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; // Clear current content

    perfumes.forEach(perfume => {
        // Find the default (first) price
        const defaultPrice = perfume.sizes[0].price;
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${perfume.image}" alt="${perfume.name}">
            <h3>${perfume.name}</h3>
            <div class="brand">${perfume.brand}</div>
            <div class="price">${defaultPrice} ${storeConfig.currency}</div>
            <button class="btn-add" onclick="addToCart('${perfume.id}')">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
}

// --- 2. CART FUNCTIONS ---
function toggleCart() {
    document.getElementById('cart-overlay').classList.toggle('active');
    document.getElementById('cart-sidebar').classList.toggle('active');
}

function addToCart(productId) {
    const product = perfumes.find(p => p.id === productId);
    if (!product) return;

    // Generate a unique ID for this cart entry based on product + size
    // We default to the first size
    const defaultSize = product.sizes[0].size;
    const cartItemId = product.id + "_" + defaultSize;

    const existingItem = cart.find(item => item.cartItemId === cartItemId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            cartItemId: cartItemId,
            productId: product.id,
            name: product.name,
            brand: product.brand,
            image: product.image,
            size: defaultSize,
            price: product.sizes[0].price,
            qty: 1
        });
    }
    
    updateCartUI();
    // Open cart automatically when adding
    if (!document.getElementById('cart-sidebar').classList.contains('active')) {
        toggleCart();
    }
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    updateCartUI();
}

function changeQty(cartItemId, change) {
    const item = cart.find(i => i.cartItemId === cartItemId);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeFromCart(cartItemId);
        } else {
            updateCartUI();
        }
    }
}

function changeSize(cartItemId, newSize) {
    const itemIndex = cart.findIndex(i => i.cartItemId === cartItemId);
    if (itemIndex === -1) return;
    
    const item = cart[itemIndex];
    const product = perfumes.find(p => p.id === item.productId);
    const newSizeData = product.sizes.find(s => s.size === newSize);
    
    if (newSizeData) {
        // Update the item
        item.size = newSize;
        item.price = newSizeData.price;
        item.cartItemId = item.productId + "_" + newSize; // Update ID
        
        // Check if combining with an existing item of the same size happens
        // (Optional edge case, but good for UX. We'll keep it simple and just update)
        updateCartUI();
    }
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const cartCount = document.getElementById('cart-count');
    const headerCount = document.getElementById('cart-header-count');
    
    // Update Counts
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalItems;
    headerCount.innerText = totalItems;

    // Render Items
    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = `<div class="empty-cart">Your cart is empty.</div>`;
        return;
    }

    cart.forEach(item => {
        const product = perfumes.find(p => p.id === item.productId);
        
        // Generate size options
        let sizeOptions = '';
        product.sizes.forEach(s => {
            const selected = s.size === item.size ? 'selected' : '';
            sizeOptions += `<option value="${s.size}" ${selected}>${s.size} - ${s.price} ${storeConfig.currency}</option>`;
        });

        const div = document.createElement('div');
        div.className = 'order-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="order-info">
                <h4>${item.name}</h4>
                <div class="brand">${item.brand}</div>
                <select class="size-select" onchange="changeSize('${item.cartItemId}', this.value)">
                    ${sizeOptions}
                </select>
                <button class="remove-btn" onclick="removeFromCart('${item.cartItemId}')">Remove</button>
                
                <div class="qty-price-row">
                    <div class="qty-controls">
                        <button onclick="changeQty('${item.cartItemId}', -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty('${item.cartItemId}', 1)">+</button>
                    </div>
                    <div class="item-price">${item.price * item.qty} ${storeConfig.currency}</div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// --- 3. ORDER SUBMISSION ---
function submitOrder(method) {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const delivery = document.querySelector('input[name="delivery"]:checked').value;

    if (!name || !phone || !address) {
        alert("Please fill in Name, Phone Number, and Address.");
        return;
    }

    // Build the message
    let message = `*New Order from ${storeConfig.storeName}*\n\n`;
    message += `*Customer Details:*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Address: ${address}\n`;
    if (email) message += `Email: ${email}\n`;
    message += `Delivery Area: ${delivery}\n\n`;
    
    message += `*Order Items:*\n`;
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        message += `- ${item.name} (${item.size}) x${item.qty} = ${itemTotal} ${storeConfig.currency}\n`;
    });
    
    message += `\n*Total: ${total} ${storeConfig.currency}*`;

    // Handle the method
    if (method === 'messenger') {
        // Copy to clipboard so user can paste in messenger
        copyToClipboard(message);
        alert("Order details copied to clipboard! Paste it in the Messenger chat that just opened.");
        window.open(storeConfig.messengerLink, '_blank');
    } 
    else if (method === 'whatsapp') {
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
    } 
    else if (method === 'copy') {
        copyToClipboard(message);
        alert("Order details copied to clipboard!");
    }
}

function copyToClipboard(text) {
    // Create a temporary textarea to hold the text
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}
// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let currentMode = localStorage.getItem('userMode') || 'customer';
let currentTheme = localStorage.getItem('theme') || 'dark';

// Function to set user mode
function setMode(mode) {
    currentMode = mode;
    localStorage.setItem('userMode', mode);
    updateUI();
    alert(`Switched to ${mode} mode`);
}

// Function to update UI based on mode
function updateUI() {
    const cartSection = document.getElementById('cart-section');
    const customerBtn = document.getElementById('customer-mode');
    const ownerBtn = document.getElementById('owner-mode');

    if (currentMode === 'customer') {
        cartSection.style.display = 'block';
        customerBtn.style.backgroundColor = '#e8680f';
        ownerBtn.style.backgroundColor = '#fd7e14';
    } else {
        cartSection.style.display = 'none';
        customerBtn.style.backgroundColor = '#fd7e14';
        ownerBtn.style.backgroundColor = '#e8680f';
    }

    updateProductButtons();
}

// Function to update product buttons based on mode
function updateProductButtons() {
    const productCategories = document.querySelectorAll('.product-category');
    productCategories.forEach(category => {
        const actionsDiv = category.querySelector('.product-actions');
        if (actionsDiv) {
            actionsDiv.remove();
        }

        const newActionsDiv = document.createElement('div');
        newActionsDiv.className = 'product-actions';

        if (currentMode === 'customer') {
            const addToCartBtn = document.createElement('button');
            addToCartBtn.className = 'btn';
            addToCartBtn.textContent = 'Add to Cart';
            addToCartBtn.onclick = () => addToCart(category.querySelector('h3').textContent, 100); // Sample price

            const buyNowBtn = document.createElement('button');
            buyNowBtn.className = 'btn';
            buyNowBtn.textContent = 'Buy Now';
            buyNowBtn.onclick = () => buyNow(category.querySelector('h3').textContent);

            newActionsDiv.appendChild(addToCartBtn);
            newActionsDiv.appendChild(buyNowBtn);
        } else {
            const editBtn = document.createElement('button');
            editBtn.className = 'btn';
            editBtn.textContent = 'Edit Inventory';
            editBtn.onclick = () => editInventory(category.querySelector('h3').textContent);

            const viewOrdersBtn = document.createElement('button');
            viewOrdersBtn.className = 'btn';
            viewOrdersBtn.textContent = 'View Orders';
            viewOrdersBtn.onclick = () => viewOrders();

            newActionsDiv.appendChild(editBtn);
            newActionsDiv.appendChild(viewOrdersBtn);
        }

        category.appendChild(newActionsDiv);
    });
}

// Function to add item to cart
function addToCart(productName, price) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        item.quantity += 1;
    } else {
        cart.push({ name: productName, price: price, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    alert(`${productName} added to cart!`);
}

// Function to buy now
function buyNow(productName) {
    // Add item to cart first
    addToCart(productName, 100);
    // Redirect to checkout page
    window.location.href = 'checkout.html';
}



// Function to update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Function to show cart (redirect to cart page)
function showCart() {
    window.location.href = 'cart.html';
}

// Function to display cart items on cart page
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalContainer = document.getElementById('cart-total');

    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="products.html" class="btn">Browse Products</a>
            </div>
        `;
        cartTotalContainer.innerHTML = '';
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="media/${getImageForProduct(item.name)}" alt="${item.name}">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-price">₹${itemTotal}</div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalContainer.innerHTML = `<h3>Total: ₹${total}</h3>`;
}

// Function to get image for product
function getImageForProduct(productName) {
    const imageMap = {
        'Cement': 'cemet.webp',
        'Iron': 'shopping.webp',
        'Steel': 'shopping.webp',
        'Pipes': 'pipes.webp',
        'Paints': 'shopping.webp',
        'Electrical Items': 'shopping.webp',
        'Tools': 'shopping.webp',
        'Sanitary Items': 'shopping.webp',
        'Other Building Materials': 'shopping.webp'
    };
    return imageMap[productName] || 'shopping.webp';
}

// Function to update quantity
function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    displayCartItems();
}

// Function to remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    displayCartItems();
}

// Function to checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your order! We will contact you soon.');
    clearCart();
    displayCartItems();
}

// Function to toggle theme
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    applyTheme();
    updateThemeButton();
}

// Function to apply theme
function applyTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
}

// Function to update theme button
function updateThemeButton() {
    const themeBtn = document.querySelector('.theme-switcher button');
    if (themeBtn) {
        themeBtn.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
    }
}

// Function to clear cart
function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    alert('Cart cleared!');
}

// Function to display orders on orders page
function displayOrders() {
    const ordersListContainer = document.getElementById('orders-list');
    if (!ordersListContainer) return;

    ordersListContainer.innerHTML = '';

    if (orders.length === 0) {
        ordersListContainer.innerHTML = `
            <div class="orders-empty">
                <h3>No Orders Yet</h3>
                <p>You haven't placed any orders yet. Start shopping to see your order history here!</p>
                <a href="products.html" class="btn">Browse Products</a>
            </div>
        `;
        return;
    }

    // Sort orders by date (newest first)
    orders.sort((a, b) => new Date(b.date) - new Date(a.date));

    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';

        const orderItemsHTML = order.items.map(item => `
            <div class="order-item">
                <img src="media/${getImageForProduct(item.name)}" alt="${item.name}">
                <div class="order-item-info">
                    <h4>${item.name}</h4>
                    <p>Quantity: ${item.quantity} | Price: ₹${item.price}</p>
                </div>
            </div>
        `).join('');

        orderCard.innerHTML = `
            <div class="order-header">
                <h3>Order #${order.id}</h3>
                <div class="order-date">${new Date(order.date).toLocaleDateString()}</div>
            </div>
            <div class="order-details">
                <div class="order-items">
                    ${orderItemsHTML}
                </div>
                <div class="order-summary">
                    <p><strong>Delivery Address:</strong> ${order.deliveryAddress}</p>
                    <p><strong>Total Quantity:</strong> ${order.totalQuantity}</p>
                    <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
                </div>
            </div>
        `;

        ordersListContainer.appendChild(orderCard);
    });
}

// Function to show checkout form
function showCheckout() {
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.style.display = 'block';
    }
}

// Function to cancel checkout
function cancelCheckout() {
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.style.display = 'none';
    }
}

// Function to confirm order
function confirmOrder(event) {
    event.preventDefault();

    const deliveryAddress = document.getElementById('delivery-address').value;
    const orderQuantity = parseInt(document.getElementById('order-quantity').value);

    if (!deliveryAddress.trim()) {
        alert('Please enter a delivery address.');
        return;
    }

    if (!orderQuantity || orderQuantity < 1) {
        alert('Please enter a valid quantity.');
        return;
    }

    // Calculate total
    let totalAmount = 0;
    let totalQuantity = 0;
    cart.forEach(item => {
        totalAmount += item.price * item.quantity;
        totalQuantity += item.quantity;
    });

    // Create order object
    const order = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        items: [...cart],
        deliveryAddress: deliveryAddress,
        totalQuantity: totalQuantity,
        totalAmount: totalAmount
    };

    // Save order
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    clearCart();

    // Hide checkout form
    cancelCheckout();

    // Show confirmation
    let orderSummary = `Order Confirmed!\n\nOrder ID: ${order.id}\nDate: ${new Date(order.date).toLocaleDateString()}\n\nItems:\n`;
    order.items.forEach(item => {
        orderSummary += `- ${item.name} (Qty: ${item.quantity}) - ₹${item.price * item.quantity}\n`;
    });
    orderSummary += `\nDelivery Address: ${order.deliveryAddress}\nTotal Quantity: ${order.totalQuantity}\nTotal Amount: ₹${order.totalAmount}\n\nThank you for your order! We will contact you soon.`;

    alert(orderSummary);

    // Refresh cart display
    displayCartItems();
}

// Function to handle customer form submission on checkout page
function handleCustomerForm(event) {
    event.preventDefault();

    // Get form data
    const customerName = document.getElementById('customer-name').value;
    const customerMobile = document.getElementById('customer-mobile').value;
    const customerEmail = document.getElementById('customer-email').value;
    const streetAddress = document.getElementById('street-address').value;
    const region = document.getElementById('region').value;
    const pinCode = document.getElementById('pin-code').value;
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;
    const country = document.getElementById('country').value;

    // Validate required fields
    if (!customerName.trim() || !customerMobile.trim() || !customerEmail.trim() ||
        !streetAddress.trim() || !region.trim() || !pinCode.trim() ||
        !city.trim() || !state.trim() || !country.trim()) {
        alert('Please fill in all required fields.');
        return;
    }

    // Store customer data temporarily
    const customerData = {
        name: customerName,
        mobile: customerMobile,
        email: customerEmail,
        address: {
            street: streetAddress,
            region: region,
            pinCode: pinCode,
            city: city,
            state: state,
            country: country
        }
    };

    localStorage.setItem('customerData', JSON.stringify(customerData));

    // Redirect to payment page
    window.location.href = 'payment.html';
}

// Function to display checkout summary
function displayCheckoutSummary() {
    const summaryContainer = document.getElementById('checkout-summary') || document.getElementById('payment-summary');
    if (!summaryContainer) return;

    summaryContainer.innerHTML = '';
    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        summaryContainer.innerHTML = `
            <div class="checkout-empty">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
                <a href="products.html" class="btn">Browse Products</a>
            </div>
        `;
        return;
    }

    const checkoutItems = document.createElement('div');
    checkoutItems.className = 'checkout-items';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        totalQuantity += item.quantity;

        const checkoutItem = document.createElement('div');
        checkoutItem.className = 'checkout-item';
        checkoutItem.innerHTML = `
            <img src="media/${getImageForProduct(item.name)}" alt="${item.name}">
            <div class="checkout-item-details">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
                <p class="item-total">₹${itemTotal}</p>
            </div>
        `;
        checkoutItems.appendChild(checkoutItem);
    });

    const checkoutTotal = document.createElement('div');
    checkoutTotal.className = 'checkout-total';
    checkoutTotal.innerHTML = `
        <p><strong>Total Quantity:</strong> ${totalQuantity}</p>
        <p><strong>Total Amount:</strong> ₹${total}</p>
    `;

    summaryContainer.appendChild(checkoutItems);
    summaryContainer.appendChild(checkoutTotal);
}

// Function to handle payment form submission
function handlePaymentForm(event) {
    event.preventDefault();

    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

    // Get customer data
    const customerData = JSON.parse(localStorage.getItem('customerData') || '{}');

    if (paymentMethod === 'cod') {
        // For Cash on Delivery, create order immediately
        createOrder(customerData, paymentMethod);
        // Show order confirmation
        showOrderConfirmation();
    } else {
        // For other payment methods, simulate payment processing
        alert('Payment processing... (This is a demo)');
        createOrder(customerData, paymentMethod);
        showOrderConfirmation();
    }
}

// Function to create order
function createOrder(customerData, paymentMethod) {
    const orderId = Date.now().toString();
    let totalAmount = 0;
    let totalQuantity = 0;

    cart.forEach(item => {
        totalAmount += item.price * item.quantity;
        totalQuantity += item.quantity;
    });

    const order = {
        id: orderId,
        date: new Date().toISOString(),
        customer: customerData,
        items: [...cart],
        paymentMethod: paymentMethod,
        totalQuantity: totalQuantity,
        totalAmount: totalAmount,
        status: 'confirmed'
    };

    // Save order
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Send WhatsApp message to owner
    sendOrderNotificationToOwner(order, customerData);

    // Clear cart and customer data
    clearCart();
    localStorage.removeItem('customerData');
}

// Function to send WhatsApp notification to owner
function sendOrderNotificationToOwner(order, customerData) {
    // Owner's WhatsApp number (replace with actual number)
    const ownerPhoneNumber = "9772923614"; // B.R. Company owner's number

    // Create message text
    let message = `🆕 New Order Received!\n\n`;
    message += `📋 Order ID: ${order.id}\n`;
    message += `📅 Date: ${new Date(order.date).toLocaleString()}\n\n`;

    message += `👤 Customer Details:\n`;
    message += `Name: ${customerData.name}\n`;
    message += `Phone: ${customerData.mobile}\n`;
    message += `Email: ${customerData.email}\n\n`;

    message += `📍 Delivery Address:\n`;
    message += `${customerData.address.street}\n`;
    message += `${customerData.address.region}, ${customerData.address.city}\n`;
    message += `${customerData.address.state} - ${customerData.address.pinCode}\n`;
    message += `${customerData.address.country}\n\n`;

    message += `🛒 Order Items:\n`;
    order.items.forEach(item => {
        message += `• ${item.name} (Qty: ${item.quantity}) - ₹${item.price * item.quantity}\n`;
    });

    message += `\n💰 Payment Method: ${order.paymentMethod.toUpperCase()}\n`;
    message += `📊 Total Quantity: ${order.totalQuantity}\n`;
    message += `💵 Total Amount: ₹${order.totalAmount}\n\n`;

    message += `📞 Please contact customer for delivery arrangements.`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);

    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${ownerPhoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp in new window/tab
    window.open(whatsappUrl, '_blank');
}

// Function to show order confirmation
function showOrderConfirmation() {
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.innerHTML = `
            <section class="section">
                <div class="container">
                    <div class="order-confirmation">
                        <h2>🎉 Order Confirmed!</h2>
                        <div class="confirmation-details">
                            <p><strong>Thank you for your order!</strong></p>
                            <p>Your order has been successfully placed and will be processed soon.</p>
                            <p>You can track your order status in the "My Orders" section.</p>
                        </div>
                        <div class="confirmation-actions">
                            <a href="orders.html" class="btn">View My Orders</a>
                            <a href="index.html" class="btn">Continue Shopping</a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
}

// Function to toggle payment details
function togglePaymentDetails() {
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
    if (!paymentMethod) return;

    // Hide all payment details
    document.querySelectorAll('.payment-details').forEach(detail => {
        detail.style.display = 'none';
    });

    // Show selected payment details
    const selectedDetails = document.getElementById(`${paymentMethod.value}-payment`);
    if (selectedDetails) {
        selectedDetails.style.display = 'block';
    }
}

// Function to toggle mobile menu
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('show');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    applyTheme();
    updateThemeButton();
    updateCartDisplay();
    updateUI();
    displayCartItems(); // Display cart items if on cart page
    displayOrders(); // Display orders if on orders page
    displayCheckoutSummary(); // Display checkout summary if on checkout/payment page

    // Add form submit event listeners
    const customerForm = document.getElementById('customer-form');
    if (customerForm) {
        customerForm.addEventListener('submit', handleCustomerForm);
    }

    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePaymentForm);

        // Add payment method change listeners
        const paymentOptions = document.querySelectorAll('input[name="payment-method"]');
        paymentOptions.forEach(option => {
            option.addEventListener('change', togglePaymentDetails);
        });

        // Initialize payment details display
        togglePaymentDetails();
    }

    // Add form submit event listener for checkout (cart page)
    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', confirmOrder);
    }
});

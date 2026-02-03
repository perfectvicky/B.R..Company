// Test script to simulate order placement and WhatsApp notification
// This simulates the complete order flow

// Mock cart data
let cart = [
    { name: 'Cement', price: 350, quantity: 2 },
    { name: 'Pipes', price: 150, quantity: 5 },
    { name: 'Tools', price: 200, quantity: 1 }
];

// Mock customer data
const customerData = {
    name: 'Rajesh Kumar',
    mobile: '9876543210',
    email: 'rajesh@example.com',
    address: {
        street: '123 Main Street',
        region: 'Near Bus Stand',
        pinCode: '341001',
        city: 'Sikar',
        state: 'Rajasthan',
        country: 'India'
    }
};

// Function to create order (copied from script.js)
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

    // Send WhatsApp message to owner
    sendOrderNotificationToOwner(order, customerData);

    console.log('Order created successfully:', order);
    return order;
}

// Function to send WhatsApp notification to owner (copied from script.js)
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

    console.log('WhatsApp URL generated:', whatsappUrl);
    console.log('Message content:');
    console.log(message);

    // In a real browser environment, this would open WhatsApp
    // window.open(whatsappUrl, '_blank');

    return whatsappUrl;
}

// Test the order creation and WhatsApp notification
console.log('Testing WhatsApp notification feature...');
console.log('Cart items:', cart);
console.log('Customer data:', customerData);

const testOrder = createOrder(customerData, 'cod');

console.log('\nTest completed successfully!');
console.log('The WhatsApp notification would open with the URL above in a real browser environment.');

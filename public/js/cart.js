// cart.js - Shopping cart management

// Product database - Comprehensive bakery catalog
const products = [
  // Cakes
  { id: 101, name: 'Chocolate Cake', price: 350, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 102, name: 'Black Forest Cake', price: 450, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 103, name: 'White Forest Cake', price: 450, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 104, name: 'Red Velvet Cake', price: 400, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 105, name: 'Fruit Cake', price: 380, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 106, name: 'Butterscotch Cake', price: 420, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 107, name: 'Vanilla Cake', price: 320, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 108, name: 'Photo Cake', price: 500, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 109, name: 'Wedding Cake', price: 800, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 110, name: 'Eggless Cake', price: 360, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  
  // Sweets
  { id: 201, name: 'Laddu', price: 150, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  { id: 202, name: 'Jalebi', price: 180, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  { id: 203, name: 'Mysore Pak', price: 200, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  { id: 204, name: 'Kaju Katli', price: 250, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  { id: 205, name: 'Barfi', price: 220, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  { id: 206, name: 'Gulab Jamun', price: 190, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  { id: 207, name: 'Rasgulla', price: 210, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  { id: 208, name: 'Soan Papdi', price: 180, image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd0b15f?auto=format&fit=crop&w=600&q=80' },
  
  // Pastries & Cupcakes
  { id: 301, name: 'Chocolate Pastry', price: 120, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 302, name: 'Strawberry Pastry', price: 140, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 303, name: 'Pineapple Pastry', price: 130, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 304, name: 'Butterscotch Pastry', price: 125, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 305, name: 'Vanilla Pastry', price: 115, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 306, name: 'Chocolate Cupcake', price: 100, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 307, name: 'Vanilla Cupcake', price: 95, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  
  // Drinks & Beverages
  { id: 401, name: 'Coca-Cola', price: 50, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 402, name: 'Pepsi', price: 50, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 403, name: 'Sprite', price: 50, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 404, name: 'Fanta', price: 50, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 405, name: 'Orange Juice', price: 100, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 406, name: 'Mango Juice', price: 110, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 407, name: 'Apple Juice', price: 100, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 408, name: 'Chocolate Milkshake', price: 120, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 409, name: 'Strawberry Milkshake', price: 120, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 410, name: 'Vanilla Milkshake', price: 115, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  { id: 411, name: 'Cold Coffee', price: 100, image: 'https://images.unsplash.com/photo-1554866585-57f1a4a981a4?auto=format&fit=crop&w=600&q=80' },
  
  // Puffs & Savouries
  { id: 501, name: 'Veg Puff', price: 40, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 502, name: 'Egg Puff', price: 45, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 503, name: 'Chicken Puff', price: 55, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 504, name: 'Paneer Puff', price: 50, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  
  // Spicy Snacks
  { id: 601, name: 'Samosa', price: 35, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 602, name: 'Mixture', price: 80, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 603, name: 'Murukku', price: 70, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 604, name: 'Chips', price: 60, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 605, name: 'Pakoda', price: 75, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 606, name: 'Bhajji', price: 60, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  
  // Biscuits & Cookies
  { id: 701, name: 'Butter Cookies', price: 120, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  { id: 702, name: 'Chocolate Chip Cookies', price: 140, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  { id: 703, name: 'Oat Cookies', price: 130, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  { id: 704, name: 'Tea Biscuits', price: 100, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  { id: 705, name: 'Cream Biscuits', price: 110, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  
  // Breads & Buns
  { id: 801, name: 'White Bread', price: 60, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
  { id: 802, name: 'Brown Bread', price: 70, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
  { id: 803, name: 'Milk Bread', price: 75, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
  { id: 804, name: 'Burger Buns', price: 80, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
  { id: 805, name: 'Sandwich Bread', price: 65, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
  { id: 806, name: 'Garlic Bread', price: 100, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' }
];

// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
async function addToCart(productId, quantity = 1) {

  const cart = getCart();

  const existingItem = cart.find(item => item.id === productId);

  let product;

  if (existingItem) {

    existingItem.quantity += quantity;

    product = existingItem;

  } else {

    product = products.find(p => p.id === productId);

    if (product) {
      cart.push({ ...product, quantity });
    }
  }

  saveCart(cart);

  // SAVE TO SQLITE DATABASE
  const username = localStorage.getItem("username");
  

  if(product){

    await fetch('/add-to-cart', {

      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({

        username: username,
        product_name: product.name,
        price: product.price,
        quantity: quantity
      })
    });
  }

  return {
    success: true,
    message: 'Item added to cart'
  };
}
// Remove item from cart
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  return { success: true, message: 'Item removed from cart' };
}

// Update quantity
function updateQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);
  
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      saveCart(cart);
    }
    return { success: true };
  }
  
  return { success: false };
}

// Get cart count
function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart total
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
}

// Clear cart
function clearCart() {
  localStorage.setItem('cart', JSON.stringify([]));
  return { success: true };
}

async function checkout() {
  const username = localStorage.getItem("currentUser");
  

  const total = getCartTotal();

  const { error } = await supabaseClient
    .from("orders")
    .insert([

        {
            username: localStorage.getItem("currentUser"),
            total: total,
            order_date: new Date().toLocaleString()
        }

    ]);

if(error){

    console.log(error);

} else {

    alert("Order Placed Successfully");

    clearCart();

    window.location.href = "index.html";

}
}
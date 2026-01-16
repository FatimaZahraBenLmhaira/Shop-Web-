let cart = [];
let cartCount = 0;

document.addEventListener('DOMContentLoaded', function() {
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.parentElement;
            const name = product.querySelector('p').textContent;
            const price = product.querySelector('span').textContent;
            addToCart(name, price);
        });
    });

    // Sort robes by price
    const sortButton = document.getElementById('sort-robes');
    sortButton.addEventListener('click', function() {
        const productsContainer = document.querySelector('#robe-soiree .products');
        const products = Array.from(productsContainer.querySelectorAll('.product'));
        products.sort((a, b) => {
            const priceA = parseInt(a.querySelector('span').textContent.replace(' DH', ''));
            const priceB = parseInt(b.querySelector('span').textContent.replace(' DH', ''));
            return priceA - priceB;
        });
        // Clear and re-append sorted products
        productsContainer.innerHTML = '';
        products.forEach(product => productsContainer.appendChild(product));
    });

    // Contact form submission
    const orderForm = document.getElementById('order-form');
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const address = document.getElementById('address').value;
        alert(`Commande envoyée!\nNom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nAdresse: ${address}\nArticles dans le panier: ${cartCount}`);
        // Here you can send the data to a server
    });
});

function addToCart(name, price) {
    cart.push({ name, price });
    cartCount++;
    updateCartDisplay();
}

function updateCartDisplay() {
    document.getElementById('cart-count').textContent = cartCount;
}

function selectItem(item) {
    alert(`Vous avez sélectionné: ${item}`);
    // Here you can add logic to highlight or add to cart
}

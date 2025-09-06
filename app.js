// SprintBuy E-commerce Application
class SprintBuyApp {
    constructor() {
        this.products = [];
        this.categories = [];
        this.users = [];
        this.coupons = [];
        this.paymentMethods = [];
        this.currentUser = null;
        this.cart = [];
        this.orders = [];
        this.reviews = [];
        this.currentPage = 'home';
        this.selectedCategory = 'all';
        this.currentProductId = null;
        this.currentRating = 0;
        this.filteredProducts = [];
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initialize());
        } else {
            this.initialize();
        }
    }

    initialize() {
        this.initializeData();
        this.initializeEventListeners();
        this.loadUserSession();
        this.loadCart();
        this.loadOrders();
        this.loadReviews();
        this.renderHomePage();
    }

    initializeData() {
        // Initialize with provided data
        this.categories = [
            "Electronics", "Clothing", "Kids Toys", "Beauty & Accessories",
            "Everyday Utensils", "Groceries", "Stationary", "Sandals & Shoes", "Books & Novels"
        ];

        this.products = [
            {
                id: 1, title: "iPhone 15 Pro", 
                description: "Latest Apple iPhone with advanced camera system and A17 Pro chip",
                price: 89999, category: "Electronics",
                image: "https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=iPhone+15+Pro",
                rating: 4.5, reviews: 234, inStock: true, discount: 10, flashSale: true
            },
            {
                id: 2, title: "Samsung Galaxy Watch 6",
                description: "Smart watch with health tracking and fitness features",
                price: 25999, category: "Electronics",
                image: "https://via.placeholder.com/300x300/7ED321/FFFFFF?text=Galaxy+Watch+6",
                rating: 4.2, reviews: 156, inStock: true, discount: 15, flashSale: false
            },
            {
                id: 3, title: "Men's Cotton T-Shirt",
                description: "Comfortable cotton t-shirt available in multiple colors",
                price: 599, category: "Clothing",
                image: "https://via.placeholder.com/300x300/BD10E0/FFFFFF?text=Cotton+T-Shirt",
                rating: 4.0, reviews: 89, inStock: true, discount: 20, flashSale: true
            },
            {
                id: 4, title: "LEGO Building Blocks Set",
                description: "Creative building blocks set for children aged 6-12 years",
                price: 1299, category: "Kids Toys",
                image: "https://via.placeholder.com/300x300/F5A623/FFFFFF?text=LEGO+Blocks",
                rating: 4.7, reviews: 312, inStock: true, discount: 0, flashSale: false
            },
            {
                id: 5, title: "Lakme Lipstick Set",
                description: "Premium lipstick collection with 6 vibrant shades",
                price: 899, category: "Beauty & Accessories",
                image: "https://via.placeholder.com/300x300/D0021B/FFFFFF?text=Lipstick+Set",
                rating: 4.3, reviews: 67, inStock: true, discount: 25, flashSale: true
            },
            {
                id: 6, title: "Non-Stick Cookware Set",
                description: "5-piece non-stick cookware set for modern kitchens",
                price: 2499, category: "Everyday Utensils",
                image: "https://via.placeholder.com/300x300/417505/FFFFFF?text=Cookware+Set",
                rating: 4.1, reviews: 145, inStock: true, discount: 30, flashSale: false
            },
            {
                id: 7, title: "Organic Rice 5kg",
                description: "Premium quality organic basmati rice",
                price: 450, category: "Groceries",
                image: "https://via.placeholder.com/300x300/9013FE/FFFFFF?text=Organic+Rice",
                rating: 4.4, reviews: 203, inStock: true, discount: 5, flashSale: false
            },
            {
                id: 8, title: "Notebook Set with Pens",
                description: "Pack of 5 notebooks with gel pens for students",
                price: 299, category: "Stationary",
                image: "https://via.placeholder.com/300x300/50E3C2/FFFFFF?text=Notebook+Set",
                rating: 3.9, reviews: 78, inStock: true, discount: 10, flashSale: true
            },
            {
                id: 9, title: "Running Shoes",
                description: "Comfortable sports shoes for running and jogging",
                price: 1899, category: "Sandals & Shoes",
                image: "https://via.placeholder.com/300x300/B8E986/FFFFFF?text=Running+Shoes",
                rating: 4.2, reviews: 167, inStock: true, discount: 20, flashSale: false
            },
            {
                id: 10, title: "The Alchemist Novel",
                description: "Bestselling novel by Paulo Coelho",
                price: 199, category: "Books & Novels",
                image: "https://via.placeholder.com/300x300/4A4A4A/FFFFFF?text=The+Alchemist",
                rating: 4.6, reviews: 445, inStock: true, discount: 15, flashSale: false
            }
        ];

        this.users = [
            { id: 1, username: "admin", password: "admin123", email: "admin@sprintbuy.com", wallet: 5000, rewards: 250 },
            { id: 2, username: "user1", password: "pass123", email: "user1@example.com", wallet: 2500, rewards: 120 },
            { id: 3, username: "user2", password: "pass123", email: "user2@example.com", wallet: 1800, rewards: 95 }
        ];

        this.coupons = [
            { code: "FLASH10", discount: 10, description: "Flash Sale 10% off" },
            { code: "SAVE20", discount: 20, description: "Save 20% on orders above ₹1000" },
            { code: "WELCOME15", discount: 15, description: "Welcome bonus 15% off" },
            { code: "LOYALTY25", discount: 25, description: "Loyalty member 25% off" }
        ];

        this.paymentMethods = ["UPI QR Code", "Debit Card", "Credit Card", "Net Banking", "EMI", "Cash on Delivery", "Wallet"];
        
        // Set initial filtered products to all products
        this.filteredProducts = [...this.products];
    }

    initializeEventListeners() {
        // Logo click to go home - use event delegation since logo might not be ready
        document.addEventListener('click', (e) => {
            if (e.target.closest('.logo') || e.target.matches('h1')) {
                e.preventDefault();
                this.goHome();
            }
        });

        // Navigation categories - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.matches('.nav-category')) {
                e.preventDefault();
                const category = e.target.getAttribute('data-category');
                this.filterByCategory(category);
            }
        });

        // Search functionality
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
        
        if (searchBtn) {
            searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.performSearch();
            });
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.performSearch();
                }
            });
        }

        // Voice Search
        const voiceSearchBtn = document.getElementById('voiceSearchBtn');
        if (voiceSearchBtn) {
            voiceSearchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.startVoiceSearch();
            });
        }

        // User Menu
        const userMenuBtn = document.getElementById('userMenuBtn');
        if (userMenuBtn) {
            userMenuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleUserMenu();
            });
        }

        // User menu links - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.matches('#loginLink')) {
                e.preventDefault();
                this.showPage('login');
            }
            if (e.target.matches('#registerLink')) {
                e.preventDefault();
                this.showPage('register');
            }
            if (e.target.matches('#profileLink')) {
                e.preventDefault();
                this.showPage('profile');
            }
            if (e.target.matches('#ordersLink')) {
                e.preventDefault();
                this.showPage('orders');
            }
            if (e.target.matches('#walletLink')) {
                e.preventDefault();
                this.showPage('wallet');
            }
            if (e.target.matches('#logoutBtn')) {
                e.preventDefault();
                this.logout();
            }
        });

        // Auth Forms
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Auth switches
        document.addEventListener('click', (e) => {
            if (e.target.matches('#switchToRegister')) {
                e.preventDefault();
                this.showPage('register');
            }
            if (e.target.matches('#switchToLogin')) {
                e.preventDefault();
                this.showPage('login');
            }
        });

        // Cart
        const cartBtn = document.getElementById('cartBtn');
        if (cartBtn) {
            cartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showPage('cart');
            });
        }
        
        // Product Navigation
        const backToProducts = document.getElementById('backToProducts');
        if (backToProducts) {
            backToProducts.addEventListener('click', (e) => {
                e.preventDefault();
                this.goHome();
            });
        }

        // Modals
        document.addEventListener('click', (e) => {
            if (e.target.matches('#continueShopping')) {
                e.preventDefault();
                this.hideModal('addToCartModal');
            }
            if (e.target.matches('#goToCart')) {
                e.preventDefault();
                this.hideModal('addToCartModal');
                this.showPage('cart');
            }
        });

        // Reviews
        const reviewForm = document.getElementById('reviewForm');
        if (reviewForm) {
            reviewForm.addEventListener('submit', (e) => this.submitReview(e));
        }
        
        document.addEventListener('click', (e) => {
            if (e.target.matches('#cancelReview')) {
                e.preventDefault();
                this.hideModal('reviewModal');
            }
        });
        
        // Star Rating - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.matches('#starRating .star')) {
                const rating = e.target.getAttribute('data-rating');
                this.setRating(rating);
            }
        });

        document.addEventListener('mouseover', (e) => {
            if (e.target.matches('#starRating .star')) {
                const rating = e.target.getAttribute('data-rating');
                this.highlightStars(rating);
            }
        });

        // Sort
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => this.sortProducts(e.target.value));
        }

        // Close modal on backdrop click
        document.addEventListener('click', (e) => {
            if (e.target.matches('.modal')) {
                this.hideModal(e.target.id);
            }
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.user-menu')) {
                const dropdown = document.getElementById('userDropdown');
                if (dropdown) {
                    dropdown.classList.add('hidden');
                }
            }
        });
    }

    // Navigation helper method
    goHome() {
        this.selectedCategory = 'all';
        this.filteredProducts = [...this.products];
        this.updateCategoryButtons();
        this.showPage('home');
    }

    updateCategoryButtons() {
        document.querySelectorAll('.nav-category').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-category') === this.selectedCategory) {
                btn.classList.add('active');
            }
        });
    }

    // User Session Management
    loadUserSession() {
        const savedUser = localStorage.getItem('sprintbuy_user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUserMenu();
        }
    }

    saveUserSession() {
        if (this.currentUser) {
            localStorage.setItem('sprintbuy_user', JSON.stringify(this.currentUser));
        } else {
            localStorage.removeItem('sprintbuy_user');
        }
    }

    handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        const user = this.users.find(u => 
            (u.username === username || u.email === username) && u.password === password
        );

        if (user) {
            this.currentUser = user;
            this.saveUserSession();
            this.updateUserMenu();
            this.goHome();
            this.showNotification('Login successful!', 'success');
        } else {
            this.showNotification('Invalid username or password', 'error');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;

        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        if (this.users.find(u => u.username === username || u.email === email)) {
            this.showNotification('Username or email already exists', 'error');
            return;
        }

        const newUser = {
            id: this.users.length + 1,
            username,
            email,
            password,
            wallet: 1000, // Welcome bonus
            rewards: 50
        };

        this.users.push(newUser);
        this.currentUser = newUser;
        this.saveUserSession();
        this.updateUserMenu();
        this.goHome();
        this.showNotification('Registration successful! Welcome bonus added to wallet!', 'success');
    }

    logout() {
        this.currentUser = null;
        this.saveUserSession();
        this.updateUserMenu();
        this.goHome();
        this.showNotification('Logged out successfully', 'success');
    }

    updateUserMenu() {
        const userMenuText = document.getElementById('userMenuText');
        const loggedInMenu = document.getElementById('loggedInMenu');
        const loggedOutMenu = document.getElementById('loggedOutMenu');

        if (this.currentUser && userMenuText && loggedInMenu && loggedOutMenu) {
            userMenuText.textContent = this.currentUser.username;
            loggedInMenu.classList.remove('hidden');
            loggedOutMenu.classList.add('hidden');
        } else if (userMenuText && loggedInMenu && loggedOutMenu) {
            userMenuText.textContent = 'Login';
            loggedInMenu.classList.add('hidden');
            loggedOutMenu.classList.remove('hidden');
        }
    }

    toggleUserMenu() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.toggle('hidden');
        }
    }

    // Product Management
    renderProducts(productsToRender = this.filteredProducts) {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;
        
        grid.innerHTML = '';

        if (productsToRender.length === 0) {
            grid.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try adjusting your search or filters.</p></div>';
            return;
        }

        productsToRender.forEach(product => {
            const productCard = this.createProductCard(product);
            grid.appendChild(productCard);
        });
    }

    renderFlashSales() {
        const flashProducts = this.products.filter(p => p.flashSale);
        const grid = document.getElementById('flashSalesGrid');
        if (!grid) return;
        
        grid.innerHTML = '';

        flashProducts.forEach(product => {
            const productCard = this.createProductCard(product);
            grid.appendChild(productCard);
        });
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const discountedPrice = product.discount > 0 ? 
            product.price - (product.price * product.discount / 100) : product.price;

        card.innerHTML = `
            <div class="product-image" style="background-image: url('${product.image}')">
                ${product.flashSale ? '<div class="product-badge">Flash Sale</div>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">${this.renderStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${discountedPrice.toLocaleString()}</span>
                    ${product.discount > 0 ? `
                        <span class="original-price">₹${product.price.toLocaleString()}</span>
                        <span class="discount-percent">${product.discount}% OFF</span>
                    ` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn btn--primary btn--full-width add-to-cart-btn" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;

        // Add event listeners to the card
        card.addEventListener('click', (e) => {
            // Don't navigate if clicking on add to cart button
            if (!e.target.matches('.add-to-cart-btn')) {
                this.showProductDetail(product.id);
            }
        });

        // Add to cart button
        const addToCartBtn = card.querySelector('.add-to-cart-btn');
        addToCartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.addToCart(product.id);
        });

        return card;
    }

    showProductDetail(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        this.currentProductId = productId;
        const productReviews = this.reviews.filter(r => r.productId === productId);
        const discountedPrice = product.discount > 0 ? 
            product.price - (product.price * product.discount / 100) : product.price;

        const productDetailEl = document.getElementById('productDetail');
        if (!productDetailEl) return;

        productDetailEl.innerHTML = `
            <div class="product-detail-image" style="background-image: url('${product.image}')"></div>
            <div class="product-detail-info">
                <h1>${product.title}</h1>
                <div class="product-rating">
                    <span class="stars">${this.renderStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <p>${product.description}</p>
                <div class="product-detail-price">
                    <span class="current-price">₹${discountedPrice.toLocaleString()}</span>
                    ${product.discount > 0 ? `
                        <span class="original-price">₹${product.price.toLocaleString()}</span>
                        <span class="discount-percent">${product.discount}% OFF</span>
                    ` : ''}
                </div>
                <div class="quantity-selector">
                    <button class="quantity-btn" id="decreaseQty">-</button>
                    <input type="number" id="productQuantity" class="form-control quantity-input" value="1" min="1">
                    <button class="quantity-btn" id="increaseQty">+</button>
                </div>
                <div class="product-actions">
                    <button class="btn btn--primary btn--lg" id="addToCartDetail">Add to Cart</button>
                    ${this.currentUser ? `<button class="btn btn--outline btn--lg" id="writeReviewBtn">Write Review</button>` : ''}
                </div>
            </div>
            <div class="reviews-section">
                <h3>Customer Reviews</h3>
                <div id="reviewsList">
                    ${productReviews.length > 0 ? 
                        productReviews.map(review => this.renderReview(review)).join('') :
                        '<p>No reviews yet. Be the first to review this product!</p>'
                    }
                </div>
            </div>
        `;

        // Add event listeners for product detail actions
        const decreaseBtn = document.getElementById('decreaseQty');
        const increaseBtn = document.getElementById('increaseQty');
        const addToCartDetailBtn = document.getElementById('addToCartDetail');
        const writeReviewBtn = document.getElementById('writeReviewBtn');

        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', () => this.changeQuantity(-1));
        }
        if (increaseBtn) {
            increaseBtn.addEventListener('click', () => this.changeQuantity(1));
        }
        if (addToCartDetailBtn) {
            addToCartDetailBtn.addEventListener('click', () => this.addToCartFromDetail());
        }
        if (writeReviewBtn) {
            writeReviewBtn.addEventListener('click', () => this.showReviewModal());
        }

        this.showPage('productDetail');
    }

    changeQuantity(change) {
        const quantityInput = document.getElementById('productQuantity');
        if (quantityInput) {
            const currentQuantity = parseInt(quantityInput.value);
            const newQuantity = Math.max(1, currentQuantity + change);
            quantityInput.value = newQuantity;
        }
    }

    addToCartFromDetail() {
        const quantityInput = document.getElementById('productQuantity');
        const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
        this.addToCart(this.currentProductId, quantity);
    }

    // Cart Management
    loadCart() {
        const savedCart = localStorage.getItem('sprintbuy_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
            this.updateCartCount();
        }
    }

    saveCart() {
        localStorage.setItem('sprintbuy_cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    addToCart(productId, quantity = 1) {
        if (!this.currentUser) {
            this.showNotification('Please login to add items to cart', 'error');
            this.showPage('login');
            return;
        }

        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                productId,
                quantity,
                addedAt: new Date().toISOString()
            });
        }

        this.saveCart();
        this.showModal('addToCartModal');
        this.showNotification('Product added to cart!', 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.saveCart();
        this.renderCartPage();
    }

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.productId === productId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeFromCart(productId);
            } else {
                this.saveCart();
                this.renderCartPage();
            }
        }
    }

    updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const count = this.cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = count;
        }
    }

    renderCartPage() {
        if (!this.currentUser) {
            this.showNotification('Please login to view cart', 'error');
            this.showPage('login');
            return;
        }

        const cartContent = document.getElementById('cartContent');
        if (!cartContent) return;
        
        if (this.cart.length === 0) {
            cartContent.innerHTML = `
                <div class="empty-state">
                    <h3>Your cart is empty</h3>
                    <p>Add some products to get started!</p>
                    <button class="btn btn--primary" onclick="app.goHome()">Continue Shopping</button>
                </div>
            `;
            return;
        }

        const cartItems = this.cart.map(item => {
            const product = this.products.find(p => p.id === item.productId);
            const discountedPrice = product.discount > 0 ? 
                product.price - (product.price * product.discount / 100) : product.price;

            return `
                <div class="cart-item">
                    <div class="cart-item-image" style="background-image: url('${product.image}')"></div>
                    <div class="cart-item-info">
                        <h4>${product.title}</h4>
                        <p>₹${discountedPrice.toLocaleString()} each</p>
                        <div class="cart-item-actions">
                            <button class="quantity-btn" onclick="app.updateCartQuantity(${item.productId}, ${item.quantity - 1})">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="app.updateCartQuantity(${item.productId}, ${item.quantity + 1})">+</button>
                            <button class="btn btn--outline btn--sm" onclick="app.removeFromCart(${item.productId})">Remove</button>
                        </div>
                    </div>
                    <div class="cart-item-total">
                        ₹${(discountedPrice * item.quantity).toLocaleString()}
                    </div>
                </div>
            `;
        }).join('');

        const subtotal = this.calculateCartSubtotal();
        const shipping = subtotal > 500 ? 0 : 40;
        const total = subtotal + shipping;

        cartContent.innerHTML = `
            <div class="cart-items">
                ${cartItems}
            </div>
            <div class="cart-summary">
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>₹${subtotal.toLocaleString()}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>${shipping === 0 ? 'FREE' : '₹' + shipping}</span>
                </div>
                <div class="coupon-section">
                    <h4>Apply Coupon</h4>
                    <div class="coupon-input">
                        <input type="text" id="couponCode" class="form-control" placeholder="Enter coupon code">
                        <button class="btn btn--outline" onclick="app.applyCoupon()">Apply</button>
                    </div>
                </div>
                <div class="summary-row summary-total">
                    <span>Total</span>
                    <span>₹${total.toLocaleString()}</span>
                </div>
                <button class="btn btn--primary btn--full-width btn--lg" onclick="app.proceedToCheckout()">
                    Proceed to Checkout
                </button>
            </div>
        `;
    }

    calculateCartSubtotal() {
        return this.cart.reduce((total, item) => {
            const product = this.products.find(p => p.id === item.productId);
            const discountedPrice = product.discount > 0 ? 
                product.price - (product.price * product.discount / 100) : product.price;
            return total + (discountedPrice * item.quantity);
        }, 0);
    }

    applyCoupon() {
        const couponInput = document.getElementById('couponCode');
        if (!couponInput) return;
        
        const couponCode = couponInput.value.toUpperCase();
        const coupon = this.coupons.find(c => c.code === couponCode);
        
        if (!coupon) {
            this.showNotification('Invalid coupon code', 'error');
            return;
        }

        const subtotal = this.calculateCartSubtotal();
        if (couponCode === 'SAVE20' && subtotal < 1000) {
            this.showNotification('Minimum order value ₹1000 required for this coupon', 'error');
            return;
        }

        this.appliedCoupon = coupon;
        this.showNotification(`Coupon applied! ${coupon.discount}% discount`, 'success');
        this.renderCartPage();
    }

    proceedToCheckout() {
        this.renderCheckoutPage();
        this.showPage('checkout');
    }

    renderCheckoutPage() {
        const subtotal = this.calculateCartSubtotal();
        const shipping = subtotal > 500 ? 0 : 40;
        const couponDiscount = this.appliedCoupon ? (subtotal * this.appliedCoupon.discount / 100) : 0;
        const total = subtotal + shipping - couponDiscount;

        const orderItems = this.cart.map(item => {
            const product = this.products.find(p => p.id === item.productId);
            return `
                <div class="order-item-summary">
                    <span>${product.title} x ${item.quantity}</span>
                    <span>₹${(product.price * item.quantity).toLocaleString()}</span>
                </div>
            `;
        }).join('');

        const paymentMethodsHtml = this.paymentMethods.map(method => `
            <div class="payment-method" onclick="app.selectPaymentMethod('${method}')">
                ${method}
            </div>
        `).join('');

        const checkoutContent = document.getElementById('checkoutContent');
        if (!checkoutContent) return;

        checkoutContent.innerHTML = `
            <div class="checkout-summary">
                <h3>Order Summary</h3>
                ${orderItems}
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>₹${subtotal.toLocaleString()}</span>
                </div>
                ${shipping > 0 ? `
                    <div class="summary-row">
                        <span>Shipping</span>
                        <span>₹${shipping}</span>
                    </div>
                ` : ''}
                ${couponDiscount > 0 ? `
                    <div class="summary-row">
                        <span>Coupon Discount</span>
                        <span>-₹${couponDiscount.toLocaleString()}</span>
                    </div>
                ` : ''}
                <div class="summary-row summary-total">
                    <span>Total</span>
                    <span>₹${total.toLocaleString()}</span>
                </div>
            </div>
            
            <div class="payment-section">
                <h3>Select Payment Method</h3>
                <div class="payment-methods">
                    ${paymentMethodsHtml}
                </div>
                <div id="paymentDetails" class="payment-details hidden"></div>
                <button id="placeOrderBtn" class="btn btn--primary btn--full-width btn--lg hidden" onclick="app.placeOrder()">
                    Place Order
                </button>
            </div>
        `;
    }

    selectPaymentMethod(method) {
        this.selectedPaymentMethod = method;
        
        // Update UI
        document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
        event.target.classList.add('selected');

        const paymentDetails = document.getElementById('paymentDetails');
        const placeOrderBtn = document.getElementById('placeOrderBtn');

        if (paymentDetails && placeOrderBtn) {
            paymentDetails.classList.remove('hidden');
            placeOrderBtn.classList.remove('hidden');

            // Show payment specific details
            let detailsHtml = '';
            switch(method) {
                case 'UPI QR Code':
                    detailsHtml = `
                        <div class="qr-code">📱</div>
                        <p>Scan the QR code with your UPI app to pay</p>
                    `;
                    break;
                case 'Debit Card':
                case 'Credit Card':
                    detailsHtml = `
                        <div class="form-group">
                            <label class="form-label">Card Number</label>
                            <input type="text" class="form-control" placeholder="1234 5678 9012 3456">
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                            <div class="form-group">
                                <label class="form-label">Expiry</label>
                                <input type="text" class="form-control" placeholder="MM/YY">
                            </div>
                            <div class="form-group">
                                <label class="form-label">CVV</label>
                                <input type="text" class="form-control" placeholder="123">
                            </div>
                        </div>
                    `;
                    break;
                case 'Net Banking':
                    detailsHtml = `
                        <div class="form-group">
                            <label class="form-label">Select Bank</label>
                            <select class="form-control">
                                <option>State Bank of India</option>
                                <option>HDFC Bank</option>
                                <option>ICICI Bank</option>
                                <option>Axis Bank</option>
                            </select>
                        </div>
                    `;
                    break;
                case 'Wallet':
                    const walletBalance = this.currentUser.wallet;
                    const total = this.calculateOrderTotal();
                    detailsHtml = `
                        <p>Wallet Balance: ₹${walletBalance.toLocaleString()}</p>
                        ${walletBalance < total ? 
                            `<p class="status status--error">Insufficient balance. Please add money to wallet.</p>` :
                            `<p class="status status--success">Sufficient balance available</p>`
                        }
                    `;
                    break;
                default:
                    detailsHtml = `<p>You will pay ₹${this.calculateOrderTotal().toLocaleString()} on delivery</p>`;
            }

            paymentDetails.innerHTML = detailsHtml;
        }
    }

    calculateOrderTotal() {
        const subtotal = this.calculateCartSubtotal();
        const shipping = subtotal > 500 ? 0 : 40;
        const couponDiscount = this.appliedCoupon ? (subtotal * this.appliedCoupon.discount / 100) : 0;
        return subtotal + shipping - couponDiscount;
    }

    placeOrder() {
        if (!this.selectedPaymentMethod) {
            this.showNotification('Please select a payment method', 'error');
            return;
        }

        const total = this.calculateOrderTotal();
        
        // Check wallet balance if wallet payment
        if (this.selectedPaymentMethod === 'Wallet' && this.currentUser.wallet < total) {
            this.showNotification('Insufficient wallet balance', 'error');
            return;
        }

        // Create order
        const order = {
            id: Date.now(),
            userId: this.currentUser.id,
            items: [...this.cart],
            total: total,
            paymentMethod: this.selectedPaymentMethod,
            status: 'Placed',
            orderDate: new Date().toISOString(),
            appliedCoupon: this.appliedCoupon
        };

        // Update user wallet if wallet payment
        if (this.selectedPaymentMethod === 'Wallet') {
            this.currentUser.wallet -= total;
            this.saveUserSession();
        }

        // Add cashback and rewards
        const cashback = Math.floor(total * 0.02); // 2% cashback
        const rewardPoints = Math.floor(total / 10); // 1 point per ₹10
        
        this.currentUser.wallet += cashback;
        this.currentUser.rewards += rewardPoints;
        this.saveUserSession();

        this.orders.push(order);
        this.saveOrders();

        // Clear cart
        this.cart = [];
        this.appliedCoupon = null;
        this.saveCart();

        // Show success message
        this.showNotification(`Order placed successfully! Order ID: #${order.id}. Cashback: ₹${cashback}`, 'success');
        
        // Simulate order processing
        setTimeout(() => {
            order.status = 'Processing';
            this.saveOrders();
        }, 2000);

        setTimeout(() => {
            order.status = 'Shipped';
            this.saveOrders();
        }, 5000);

        this.showPage('orders');
    }

    // Order Management
    loadOrders() {
        const savedOrders = localStorage.getItem('sprintbuy_orders');
        if (savedOrders) {
            this.orders = JSON.parse(savedOrders);
        }
    }

    saveOrders() {
        localStorage.setItem('sprintbuy_orders', JSON.stringify(this.orders));
    }

    renderOrdersPage() {
        if (!this.currentUser) {
            this.showNotification('Please login to view orders', 'error');
            this.showPage('login');
            return;
        }

        const userOrders = this.orders.filter(order => order.userId === this.currentUser.id);
        const ordersContent = document.getElementById('ordersContent');
        if (!ordersContent) return;

        if (userOrders.length === 0) {
            ordersContent.innerHTML = `
                <div class="empty-state">
                    <h3>No orders yet</h3>
                    <p>Start shopping to see your orders here!</p>
                    <button class="btn btn--primary" onclick="app.goHome()">Start Shopping</button>
                </div>
            `;
            return;
        }

        const ordersHtml = userOrders.map(order => {
            const orderItems = order.items.map(item => {
                const product = this.products.find(p => p.id === item.productId);
                return `${product.title} x ${item.quantity}`;
            }).join(', ');

            return `
                <div class="order-item">
                    <div class="order-header">
                        <div>
                            <h4>Order #${order.id}</h4>
                            <p>${new Date(order.orderDate).toLocaleDateString()}</p>
                        </div>
                        <div class="order-status status-${order.status.toLowerCase()}">${order.status}</div>
                    </div>
                    <p><strong>Items:</strong> ${orderItems}</p>
                    <p><strong>Total:</strong> ₹${order.total.toLocaleString()}</p>
                    <p><strong>Payment:</strong> ${order.paymentMethod}</p>
                    <div class="order-actions">
                        ${order.status === 'Placed' || order.status === 'Processing' ? 
                            `<button class="btn btn--outline btn--sm" onclick="app.cancelOrder(${order.id})">Cancel Order</button>` : ''}
                        ${order.status === 'Delivered' ? 
                            `<button class="btn btn--outline btn--sm" onclick="app.returnOrder(${order.id})">Return Order</button>` : ''}
                    </div>
                </div>
            `;
        }).join('');

        ordersContent.innerHTML = ordersHtml;
    }

    cancelOrder(orderId) {
        const order = this.orders.find(o => o.id === orderId);
        if (order && (order.status === 'Placed' || order.status === 'Processing')) {
            order.status = 'Cancelled';
            
            // Refund to wallet if paid via wallet
            if (order.paymentMethod === 'Wallet') {
                this.currentUser.wallet += order.total;
                this.saveUserSession();
            }
            
            this.saveOrders();
            this.renderOrdersPage();
            this.showNotification('Order cancelled successfully', 'success');
        }
    }

    returnOrder(orderId) {
        const order = this.orders.find(o => o.id === orderId);
        if (order && order.status === 'Delivered') {
            order.status = 'Returned';
            
            // 48-hour return policy cashback
            const cashback = Math.floor(order.total * 0.8); // 80% refund
            this.currentUser.wallet += cashback;
            this.saveUserSession();
            
            this.saveOrders();
            this.renderOrdersPage();
            this.showNotification(`Order returned successfully! ₹${cashback} added to wallet`, 'success');
        }
    }

    // Reviews and Ratings
    loadReviews() {
        const savedReviews = localStorage.getItem('sprintbuy_reviews');
        if (savedReviews) {
            this.reviews = JSON.parse(savedReviews);
        }
    }

    saveReviews() {
        localStorage.setItem('sprintbuy_reviews', JSON.stringify(this.reviews));
    }

    showReviewModal() {
        if (!this.currentUser) {
            this.showNotification('Please login to write a review', 'error');
            return;
        }
        this.showModal('reviewModal');
    }

    setRating(rating) {
        this.currentRating = parseInt(rating);
        this.highlightStars(rating);
    }

    highlightStars(rating) {
        document.querySelectorAll('#starRating .star').forEach((star, index) => {
            if (index < rating) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }

    submitReview(e) {
        e.preventDefault();
        const reviewTextEl = document.getElementById('reviewText');
        const reviewText = reviewTextEl ? reviewTextEl.value : '';
        
        if (this.currentRating === 0) {
            this.showNotification('Please select a rating', 'error');
            return;
        }

        const review = {
            id: Date.now(),
            productId: this.currentProductId,
            userId: this.currentUser.id,
            username: this.currentUser.username,
            rating: this.currentRating,
            text: reviewText,
            date: new Date().toISOString()
        };

        this.reviews.push(review);
        this.saveReviews();
        
        // Update product rating
        const product = this.products.find(p => p.id === this.currentProductId);
        const productReviews = this.reviews.filter(r => r.productId === this.currentProductId);
        const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
        product.rating = Math.round(avgRating * 10) / 10;
        product.reviews = productReviews.length;

        this.hideModal('reviewModal');
        this.showProductDetail(this.currentProductId);
        this.showNotification('Review added successfully!', 'success');
        
        // Reset form
        this.currentRating = 0;
        if (reviewTextEl) reviewTextEl.value = '';
        this.highlightStars(0);
    }

    renderReview(review) {
        return `
            <div class="review-item">
                <div class="review-header">
                    <div>
                        <strong>${review.username}</strong>
                        <div class="stars">${this.renderStars(review.rating)}</div>
                    </div>
                    <span>${new Date(review.date).toLocaleDateString()}</span>
                </div>
                <p>${review.text}</p>
            </div>
        `;
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let starsHtml = '';
        
        for (let i = 0; i < fullStars; i++) {
            starsHtml += '⭐';
        }
        if (hasHalfStar) {
            starsHtml += '⭐';
        }
        
        return starsHtml;
    }

    // Profile and Wallet
    renderProfilePage() {
        if (!this.currentUser) {
            this.showNotification('Please login to view profile', 'error');
            this.showPage('login');
            return;
        }

        const userOrders = this.orders.filter(order => order.userId === this.currentUser.id);
        const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);

        const profileInfo = document.getElementById('profileInfo');
        if (!profileInfo) return;

        profileInfo.innerHTML = `
            <div class="profile-details">
                <h3>Welcome, ${this.currentUser.username}!</h3>
                <p><strong>Email:</strong> ${this.currentUser.email}</p>
                <p><strong>Member since:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
            
            <div class="profile-stats">
                <div class="stat-card">
                    <div class="stat-number">${userOrders.length}</div>
                    <div class="stat-label">Total Orders</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">₹${totalSpent.toLocaleString()}</div>
                    <div class="stat-label">Total Spent</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">₹${this.currentUser.wallet.toLocaleString()}</div>
                    <div class="stat-label">Wallet Balance</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${this.currentUser.rewards}</div>
                    <div class="stat-label">Reward Points</div>
                </div>
            </div>
        `;
    }

    renderWalletPage() {
        if (!this.currentUser) {
            this.showNotification('Please login to view wallet', 'error');
            this.showPage('login');
            return;
        }

        // Generate sample transaction history
        const transactions = [
            { type: 'credit', amount: 1000, description: 'Welcome Bonus', date: new Date() },
            { type: 'debit', amount: 500, description: 'Order Payment', date: new Date() },
            { type: 'credit', amount: 50, description: 'Cashback', date: new Date() }
        ];

        const transactionsHtml = transactions.map(transaction => `
            <div class="transaction-item">
                <div>
                    <strong>${transaction.description}</strong>
                    <small>${transaction.date.toLocaleDateString()}</small>
                </div>
                <span class="${transaction.type === 'credit' ? 'status--success' : 'status--error'}">
                    ${transaction.type === 'credit' ? '+' : '-'}₹${transaction.amount.toLocaleString()}
                </span>
            </div>
        `).join('');

        const walletContent = document.getElementById('walletContent');
        if (!walletContent) return;

        walletContent.innerHTML = `
            <div class="wallet-balance">
                <h3>Current Balance</h3>
                <div class="balance-amount">₹${this.currentUser.wallet.toLocaleString()}</div>
                <button class="btn btn--primary" onclick="app.addMoneyToWallet()">Add Money</button>
            </div>
            
            <div class="rewards-section">
                <h3>Loyalty Points: ${this.currentUser.rewards}</h3>
                <p>Earn 1 point for every ₹10 spent. Get 2% cashback on all orders!</p>
            </div>
            
            <div class="transaction-history">
                <h3>Recent Transactions</h3>
                ${transactionsHtml}
            </div>
        `;
    }

    addMoneyToWallet() {
        const amount = prompt('Enter amount to add to wallet:');
        if (amount && !isNaN(amount) && amount > 0) {
            this.currentUser.wallet += parseInt(amount);
            this.saveUserSession();
            this.renderWalletPage();
            this.showNotification(`₹${amount} added to wallet successfully!`, 'success');
        }
    }

    // Search and Filtering
    performSearch() {
        const searchInput = document.getElementById('searchInput');
        const query = searchInput ? searchInput.value.toLowerCase() : '';
        
        if (!query) {
            this.filteredProducts = [...this.products];
            this.renderProducts();
            return;
        }

        this.filteredProducts = this.products.filter(product =>
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

        this.renderProducts();
        
        // If not on home page, go to home to show results
        if (this.currentPage !== 'home') {
            this.showPage('home');
        }
    }

    startVoiceSearch() {
        if (!('webkitSpeechRecognition' in window)) {
            this.showNotification('Voice search not supported in this browser', 'error');
            return;
        }

        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        const voiceBtn = document.getElementById('voiceSearchBtn');
        recognition.onstart = () => {
            if (voiceBtn) voiceBtn.textContent = '🎙️';
            this.showNotification('Listening...', 'info');
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.value = transcript;
                this.performSearch();
            }
        };

        recognition.onerror = () => {
            this.showNotification('Voice search failed', 'error');
        };

        recognition.onend = () => {
            if (voiceBtn) voiceBtn.textContent = '🎤';
        };

        recognition.start();
    }

    filterByCategory(category) {
        this.selectedCategory = category;
        this.updateCategoryButtons();

        if (category === 'all') {
            this.filteredProducts = [...this.products];
        } else {
            this.filteredProducts = this.products.filter(product => product.category === category);
        }

        this.renderProducts();
        
        // If not on home page, go to home to show filtered results
        if (this.currentPage !== 'home') {
            this.showPage('home');
        }
    }

    sortProducts(sortBy) {
        let sortedProducts = [...this.filteredProducts];

        switch (sortBy) {
            case 'price-low':
                sortedProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sortedProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                sortedProducts.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
                break;
            default:
                sortedProducts = [...this.filteredProducts];
        }

        this.renderProducts(sortedProducts);
    }

    // Page Management
    showPage(pageName) {
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        const targetPage = document.getElementById(`${pageName}Page`);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageName;

            // Render page content
            switch (pageName) {
                case 'home':
                    this.renderHomePage();
                    break;
                case 'cart':
                    this.renderCartPage();
                    break;
                case 'profile':
                    this.renderProfilePage();
                    break;
                case 'orders':
                    this.renderOrdersPage();
                    break;
                case 'wallet':
                    this.renderWalletPage();
                    break;
            }

            // Close user menu
            const dropdown = document.getElementById('userDropdown');
            if (dropdown) {
                dropdown.classList.add('hidden');
            }
        }
    }

    renderHomePage() {
        this.renderFlashSales();
        this.renderProducts();
    }

    // Modal Management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    // Notifications
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification status status--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            padding: 12px 16px;
            border-radius: 8px;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize the application
let app;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        app = new SprintBuyApp();
    });
} else {
    app = new SprintBuyApp();
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
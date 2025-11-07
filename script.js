// Database simulation using localStorage
class DulceVipeDB {
    constructor() {
        this.initializeDB();
    }

    initializeDB() {
        if (!localStorage.getItem('dulcevipe_products')) {
            const initialProducts = [
                // Tortas
                {
                    id: 1,
                    name: 'Torta de Chocolate',
                    category: 'tortas',
                    price: 120.00,
                    flavors: ['Chocolate Negro', 'Chocolate con Leche', 'Chocolate Blanco'],
                    description: 'Deliciosa torta de chocolate con cobertura cremosa',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 2,
                    name: 'Torta de Vainilla',
                    category: 'tortas',
                    price: 100.00,
                    flavors: ['Vainilla Clásica', 'Vainilla con Frutas'],
                    description: 'Suave torta de vainilla perfecta para cualquier ocasión',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 3,
                    name: 'Torta Red Velvet',
                    category: 'tortas',
                    price: 150.00,
                    flavors: ['Red Velvet Tradicional'],
                    description: 'Elegante torta red velvet con cream cheese',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 19,
                    name: 'Torta Tres Leches',
                    category: 'tortas',
                    price: 130.00,
                    flavors: ['Tres Leches Clásica', 'Tres Leches con Coco', 'Tres Leches con Frutas'],
                    description: 'Deliciosa torta tres leches húmeda y cremosa',
                    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                    featured: true
                },
                
                // Queques
                {
                    id: 4,
                    name: 'Queque de Limón',
                    category: 'queques',
                    price: 45.00,
                    flavors: ['Limón Natural', 'Limón con Amapola'],
                    description: 'Queque húmedo con sabor cítrico refrescante',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 5,
                    name: 'Queque de Zanahoria',
                    category: 'queques',
                    price: 50.00,
                    flavors: ['Zanahoria con Nueces', 'Zanahoria con Pasas'],
                    description: 'Queque saludable con zanahoria y especias',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 18,
                    name: 'Queque de Chocolate Premium',
                    category: 'queques',
                    price: 55.00,
                    flavors: ['Chocolate Belga', 'Chocolate con Frambuesa', 'Triple Chocolate'],
                    description: 'Queque de chocolate intenso con ingredientes premium',
                    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                    featured: true
                },
                
                // Galletas
                {
                    id: 6,
                    name: 'Galletas Decoradas',
                    category: 'galletas',
                    price: 8.00,
                    flavors: ['Vainilla', 'Chocolate', 'Limón'],
                    description: 'Galletas artesanales decoradas para ocasiones especiales',
                    image: 'tortaa.jpg'
                },
                {
                    id: 7,
                    name: 'Galletas de Avena',
                    category: 'galletas',
                    price: 6.00,
                    flavors: ['Avena con Pasas', 'Avena con Chocolate'],
                    description: 'Galletas crujientes de avena, perfectas para el desayuno',
                    image: 'tortaa.jpg'
                },
                
                // Empanadas
                {
                    id: 8,
                    name: 'Empanadas Dulces',
                    category: 'empanadas',
                    price: 12.00,
                    flavors: ['Dulce de Leche', 'Manzana Canela', 'Queso con Dulce'],
                    description: 'Empanadas horneadas con rellenos dulces tradicionales',
                    image: 'tortaa.jpg',
                    featured: true
                },
                
                // Cromball
                {
                    id: 9,
                    name: 'Cromball Clásico',
                    category: 'cromball',
                    price: 25.00,
                    flavors: ['Chocolate', 'Vainilla', 'Fresa'],
                    description: 'El famoso cromball con cobertura de chocolate',
                    image: 'tortaa.jpg'
                },
                {
                    id: 10,
                    name: 'Cromball Premium',
                    category: 'cromball',
                    price: 35.00,
                    flavors: ['Nutella', 'Oreo', 'Dulce de Leche'],
                    description: 'Cromball gourmet con ingredientes premium',
                    image: 'tortaa.jpg'
                },
                
                // Cookies
                {
                    id: 11,
                    name: 'Cookies Americanas',
                    category: 'cookies',
                    price: 15.00,
                    flavors: ['Chispas de Chocolate', 'Doble Chocolate', 'Nueces'],
                    description: 'Cookies estilo americano, suaves por dentro y crujientes por fuera',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 16,
                    name: 'Crumbl Cookies Chocolate',
                    category: 'cookies',
                    price: 18.00,
                    flavors: ['Chocolate Chip', 'Triple Chocolate', 'Chocolate Brownie'],
                    description: 'Cookies estilo Crumbl, extra grandes y suaves con bordes crujientes',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 17,
                    name: 'Crumbl Cookies Especiales',
                    category: 'cookies',
                    price: 20.00,
                    flavors: ['Nutella', 'Oreo Cream', 'Caramelo Salado', 'Red Velvet'],
                    description: 'Cookies gourmet estilo Crumbl con sabores únicos y decoración artesanal',
                    image: 'tortaa.jpg',
                    featured: true
                },
                
                // Postres Fríos
                {
                    id: 12,
                    name: 'Gelatina Artesanal',
                    category: 'frios',
                    price: 20.00,
                    flavors: ['Fresa', 'Limón', 'Uva', 'Mango'],
                    description: 'Gelatina casera con frutas naturales',
                    image: 'tortaa.jpg'
                },
                {
                    id: 13,
                    name: 'Flan Casero',
                    category: 'frios',
                    price: 30.00,
                    flavors: ['Vainilla', 'Coco', 'Café'],
                    description: 'Flan cremoso con caramelo casero',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 14,
                    name: 'Pie de Limón',
                    category: 'frios',
                    price: 80.00,
                    flavors: ['Limón Clásico', 'Limón con Merengue'],
                    description: 'Refrescante pie de limón con base de galleta',
                    image: 'tortaa.jpg'
                },
                {
                    id: 15,
                    name: 'Carlota de Chocolate',
                    category: 'frios',
                    price: 90.00,
                    flavors: ['Chocolate Negro', 'Chocolate con Café'],
                    description: 'Elegante carlota de chocolate con capas de bizcocho',
                    image: 'tortaa.jpg'
                },
                
                // Productos Premium Adicionales
                {
                    id: 20,
                    name: 'Mini Tortas Personalizadas',
                    category: 'tortas',
                    price: 25.00,
                    flavors: ['Chocolate', 'Vainilla', 'Red Velvet', 'Limón'],
                    description: 'Pequeñas tortas perfectas para ocasiones íntimas',
                    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                    featured: true
                },
                {
                    id: 21,
                    name: 'Galletas Premium Decoradas',
                    category: 'galletas',
                    price: 12.00,
                    flavors: ['Vainilla Royal', 'Chocolate Belga', 'Limón Artesanal'],
                    description: 'Galletas decoradas con técnicas profesionales de repostería',
                    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                    featured: true
                },
                {
                    id: 22,
                    name: 'Empanadas Gourmet',
                    category: 'empanadas',
                    price: 18.00,
                    flavors: ['Dulce de Leche Premium', 'Nutella', 'Frutas del Bosque'],
                    description: 'Empanadas dulces con rellenos gourmet y masa artesanal',
                    image: 'tortaa.jpg',
                    featured: true
                },
                {
                    id: 23,
                    name: 'Postre Signature DulceVipe',
                    category: 'frios',
                    price: 35.00,
                    flavors: ['Chocolate-Caramelo', 'Vainilla-Frambuesa', 'Café-Baileys'],
                    description: 'Nuestro postre exclusivo, una creación única de la casa',
                    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                    featured: true
                },
                {
                    id: 24,
                    name: 'Combo Familiar',
                    category: 'tortas',
                    price: 180.00,
                    flavors: ['Torta + 6 Cupcakes + 12 Galletas'],
                    description: 'Combo perfecto para celebraciones familiares',
                    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                    featured: true
                }
            ];
            
            localStorage.setItem('dulcevipe_products', JSON.stringify(initialProducts));
        }
        
        if (!localStorage.getItem('dulcevipe_orders')) {
            localStorage.setItem('dulcevipe_orders', JSON.stringify([]));
        }
    }

    getProducts() {
        return JSON.parse(localStorage.getItem('dulcevipe_products') || '[]');
    }

    saveProducts(products) {
        localStorage.setItem('dulcevipe_products', JSON.stringify(products));
    }

    addProduct(product) {
        const products = this.getProducts();
        product.id = Date.now();
        products.push(product);
        this.saveProducts(products);
        return product;
    }

    updateProduct(id, updatedProduct) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updatedProduct };
            this.saveProducts(products);
            return products[index];
        }
        return null;
    }

    deleteProduct(id) {
        const products = this.getProducts();
        const filteredProducts = products.filter(p => p.id !== id);
        this.saveProducts(filteredProducts);
    }

    getOrders() {
        return JSON.parse(localStorage.getItem('dulcevipe_orders') || '[]');
    }

    addOrder(order) {
        const orders = this.getOrders();
        order.id = Date.now();
        order.date = new Date().toISOString();
        order.status = 'Pendiente';
        orders.push(order);
        localStorage.setItem('dulcevipe_orders', JSON.stringify(orders));
        return order;
    }
}

// Initialize database
const db = new DulceVipeDB();

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const filterBtns = document.querySelectorAll('.filter-btn');
const productsGrid = document.getElementById('productsGrid');
const featuredProducts = document.getElementById('featuredProducts');
const orderForm = document.getElementById('orderForm');
const adminLink = document.getElementById('adminLink');
const adminPanel = document.getElementById('admin');
const adminLogin = document.getElementById('adminLogin');
const adminContent = document.getElementById('adminContent');
const loginForm = document.getElementById('loginForm');
const productForm = document.getElementById('productForm');
const adminProductsList = document.getElementById('adminProductsList');
const tabBtns = document.querySelectorAll('.tab-btn');
const ordersList = document.getElementById('ordersList');

// Mobile menu toggle
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Smooth scrolling for navigation links (only for same-page anchors)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Ensure navigation links work properly
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        // Only prevent default for anchor links, not page navigation
        if (!href.startsWith('#') && (href.endsWith('.html') || href.includes('.'))) {
            // Allow normal navigation for .html files
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            // Don't prevent default - let the browser navigate normally
        }
    });
});

// Product filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        displayProducts(category);
    });
});

// Display products
function displayProducts(category = 'all') {
    console.log('displayProducts called with category:', category);
    const products = db.getProducts();
    console.log('Total products:', products.length);
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    console.log('Filtered products:', filteredProducts.length);
    
    if (!productsGrid) {
        console.error('productsGrid element not found');
        return;
    }
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        console.log('Creating card for product:', product.name, 'Image:', product.image);
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    console.log('Products displayed successfully');
}

// Display featured products
function displayFeaturedProducts() {
    const products = db.getProducts();
    const featured = products.filter(product => product.featured);
    
    // Para la página de contacto
    if (featuredProducts) {
        featuredProducts.innerHTML = '';
        
        featured.forEach(product => {
            const productCard = createProductCard(product);
            featuredProducts.appendChild(productCard);
        });
    }
    
    // Para la página de inicio
    const featuredProductsHome = document.getElementById('featuredProductsHome');
    if (featuredProductsHome) {
        featuredProductsHome.innerHTML = '';
        
        featured.forEach(product => {
            const productCard = createProductCard(product);
            featuredProductsHome.appendChild(productCard);
        });
    }
}

// Create product card
function createProductCard(product) {
    console.log('Creating product card for:', product.name, 'with image:', product.image);
    const card = document.createElement('div');
    card.className = 'product-card clickable-product';
    card.style.cursor = 'pointer';
    card.onclick = () => goToProductDetail(product.id, product.name);
    
    card.innerHTML = `
        <div class="product-image">
            ${product.image ? 
                `<img src="${product.image}" alt="${product.name}" loading="lazy" onerror="console.error('Image failed to load: ${product.image}'); this.parentElement.innerHTML='${getProductIcon(product.category)}'">` : 
                getProductIcon(product.category)
            }
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">Bs. ${product.price.toFixed(2)}</p>
            <p class="product-flavors"><strong>Sabores:</strong> ${product.flavors.join(', ')}</p>
            <p class="product-description">${product.description}</p>
            <div class="product-actions">
                <span class="view-details-hint">
                    <i class="fas fa-eye"></i>
                    Click para ver detalles y sabores
                </span>
            </div>
        </div>
    `;
    return card;
}



// Get category display name
function getCategoryName(category) {
    const names = {
        tortas: 'Tortas',
        queques: 'Queques',
        cookies: 'Cookies',
        galletas: 'Galletas',
        empanadas: 'Empanadas',
        cromball: 'Cromball',
        frios: 'Postres Fríos'
    };
    return names[category] || category;
}

// Get product icon based on category
function getProductIcon(category) {
    const icons = {
        tortas: '🎂',
        queques: '🧁',
        galletas: '🍪',
        empanadas: '🥟',
        cromball: '🍰',
        cookies: '🍪',
        frios: '🍮'
    };
    return icons[category] || '🍰';
}

// Order form submission
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(orderForm);
        const order = {
            customerName: formData.get('customerName'),
            customerPhone: formData.get('customerPhone'),
            customerEmail: formData.get('customerEmail') || '',
            customerAddress: formData.get('customerAddress'),
            orderDetails: formData.get('orderDetails'),
            deliveryDate: formData.get('deliveryDate'),
            deliveryTime: formData.get('deliveryTime') || '',
            specialRequests: formData.get('specialRequests') || ''
        };
        
        db.addOrder(order);
        
        // Send notification to admin
        sendOrderNotification(order);
        
        showMessage('¡Pedido enviado exitosamente! Nos pondremos en contacto contigo pronto.', 'success');
        orderForm.reset();
    });
}

// Admin functionality
if (adminLink) {
    adminLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (adminPanel) {
            adminPanel.style.display = 'block';
            adminPanel.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Admin login - Only for non-admin.html pages
if (loginForm && !window.location.pathname.includes('admin.html')) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const password = document.getElementById('adminPassword').value;
        
        // Simple password check (in production, use proper authentication)
        if (password === 'dulcevipe2024') {
            if (adminLogin) adminLogin.style.display = 'none';
            if (adminContent) adminContent.style.display = 'block';
            loadAdminProducts();
            loadOrders();
        } else {
            showMessage('Contraseña incorrecta', 'error');
        }
    });
}

// Tab switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const tabId = btn.dataset.tab;
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.style.display = 'none';
        });
        document.getElementById(tabId + 'Tab').style.display = 'block';
    });
});

// Product form submission
if (productForm) {
    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(productForm);
        const productId = formData.get('productId');
        
        const product = {
            name: formData.get('productName'),
            category: formData.get('productCategory'),
            price: parseFloat(formData.get('productPrice')),
            flavors: formData.get('productFlavors').split(',').map(f => f.trim()).filter(f => f),
            description: formData.get('productDescription'),
            featured: formData.get('productFeatured') === 'on'
        };
        
        if (productId) {
            // Update existing product
            db.updateProduct(parseInt(productId), product);
            showMessage('Producto actualizado exitosamente', 'success');
        } else {
            // Add new product
            db.addProduct(product);
            showMessage('Producto agregado exitosamente', 'success');
        }
        
        productForm.reset();
        const productIdField = document.getElementById('productId');
        if (productIdField) productIdField.value = '';
        
        const saveBtn = document.getElementById('saveProductBtn');
        if (saveBtn) saveBtn.innerHTML = '<i class="fas fa-save"></i> Guardar Producto';
        
        const cancelBtn = document.getElementById('cancelEditBtn');
        if (cancelBtn) cancelBtn.style.display = 'none';
        
        // Hide form after saving
        const form = document.getElementById('productForm');
        if (form) form.style.display = 'none';
        
        loadAdminProducts();
        displayProducts();
        displayFeaturedProducts();
    });
}

// Cancel edit
const cancelEditBtn = document.getElementById('cancelEditBtn');
if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
        if (productForm) productForm.reset();
        const productIdField = document.getElementById('productId');
        if (productIdField) productIdField.value = '';
        
        const saveBtn = document.getElementById('saveProductBtn');
        if (saveBtn) saveBtn.innerHTML = '<i class="fas fa-save"></i> Guardar Producto';
        
        cancelEditBtn.style.display = 'none';
        
        // Hide form
        const form = document.getElementById('productForm');
        if (form) form.style.display = 'none';
    });
}

// Load admin products
function loadAdminProducts() {
    const products = db.getProducts();
    adminProductsList.innerHTML = '';
    
    products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'admin-product-item';
        productItem.innerHTML = `
            <div>
                <strong>${product.name}</strong> - ${product.category} - Bs. ${product.price.toFixed(2)}
            </div>
            <div class="admin-product-actions">
                <button class="edit-btn" onclick="editProduct(${product.id})">Editar</button>
                <button class="delete-btn" onclick="deleteProduct(${product.id})">Eliminar</button>
            </div>
        `;
        adminProductsList.appendChild(productItem);
    });
}

// Edit product
function editProduct(id) {
    const products = db.getProducts();
    const product = products.find(p => p.id === id);
    
    if (product) {
        const productIdField = document.getElementById('productId');
        const productNameField = document.getElementById('productName');
        const productCategoryField = document.getElementById('productCategory');
        const productPriceField = document.getElementById('productPrice');
        const productFlavorsField = document.getElementById('productFlavors');
        const productDescriptionField = document.getElementById('productDescription');
        const productFeaturedField = document.getElementById('productFeatured');
        const saveBtn = document.getElementById('saveProductBtn');
        const cancelBtn = document.getElementById('cancelEditBtn');
        const form = document.getElementById('productForm');
        const formTitle = document.getElementById('formTitle');
        
        if (productIdField) productIdField.value = product.id;
        if (productNameField) productNameField.value = product.name;
        if (productCategoryField) productCategoryField.value = product.category;
        if (productPriceField) productPriceField.value = product.price;
        if (productFlavorsField) productFlavorsField.value = product.flavors.join(', ');
        if (productDescriptionField) productDescriptionField.value = product.description;
        if (productFeaturedField) productFeaturedField.checked = product.featured || false;
        
        if (saveBtn) saveBtn.innerHTML = '<i class="fas fa-save"></i> Actualizar Producto';
        if (cancelBtn) cancelBtn.style.display = 'inline-block';
        if (form) form.style.display = 'block';
        if (formTitle) formTitle.textContent = 'Editar Producto';
        
        if (form) form.scrollIntoView({ behavior: 'smooth' });
    }
}

// Delete product
function deleteProduct(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        db.deleteProduct(id);
        loadAdminProducts();
        displayProducts();
        displayFeaturedProducts();
        showMessage('Producto eliminado exitosamente', 'success');
    }
}

// Load orders
function loadOrders() {
    const orders = db.getOrders();
    ordersList.innerHTML = '';
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p>No hay pedidos registrados.</p>';
        return;
    }
    
    orders.reverse().forEach(order => {
        const orderItem = document.createElement('div');
        orderItem.className = 'admin-product-item';
        orderItem.innerHTML = `
            <div>
                <strong>${order.customerName}</strong><br>
                <small>Teléfono: ${order.customerPhone}</small><br>
                <small>Fecha: ${new Date(order.date).toLocaleDateString()}</small><br>
                <small>Entrega: ${order.deliveryDate}</small><br>
                <strong>Pedido:</strong> ${order.orderDetails}<br>
                <strong>Dirección:</strong> ${order.customerAddress}
            </div>
            <div>
                <span class="status">${order.status}</span>
            </div>
        `;
        ordersList.appendChild(orderItem);
    });
}

// Show message
function showMessage(text, type) {
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Initialize the application based on current page
document.addEventListener('DOMContentLoaded', () => {
    // Check which page we're on and initialize accordingly
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'productos.html' && productsGrid) {
        displayProducts();
    }
    
    if ((currentPage === 'index.html' || currentPage === '' || currentPage === 'contacto.html') && featuredProducts) {
        displayFeaturedProducts();
    }
    
    if (currentPage === 'admin.html') {
        // Admin page initialization is handled in admin.html
    }
});

// Make functions global for onclick handlers
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
// ===== NOTIFICATION SYSTEM =====
// Configuration for admin notifications
const ADMIN_CONFIG = {
    // WhatsApp number of the administrator (replace with actual number)
    whatsappNumber: '59167219778', // Format: country code + number without +
    // Alternative phone number for SMS
    smsNumber: '67219778',
    // Email for backup notifications
    email: 'choqueandrea1602@gmail.com'
};

// Send notification to admin when new order is received
function sendOrderNotification(order) {
    console.log('Sending order notification to admin...', order);
    
    // Create notification message
    const message = createOrderNotificationMessage(order);
    
    // Try multiple notification methods
    sendWhatsAppNotification(message, order);
    sendEmailNotification(order);
    
    // Store notification in local storage for admin panel
    storeNotificationForAdmin(order);
}

// Create formatted message for notifications
function createOrderNotificationMessage(order) {
    const message = `🔔 *NUEVO PEDIDO - DulceVipe*

👤 *Cliente:* ${order.customerName}
📞 *Teléfono:* ${order.customerPhone}
📧 *Email:* ${order.customerEmail || 'No proporcionado'}

📍 *Dirección:*
${order.customerAddress}

🛍️ *Detalles del Pedido:*
${order.orderDetails}

📅 *Fecha de Entrega:* ${order.deliveryDate}
⏰ *Hora Preferida:* ${getDeliveryTimeText(order.deliveryTime)}

💬 *Solicitudes Especiales:*
${order.specialRequests || 'Ninguna'}

📋 *ID del Pedido:* ${order.id}
🕐 *Recibido:* ${new Date(order.date).toLocaleString()}

---
Responde a este pedido lo antes posible.`;

    return message;
}

// Send WhatsApp notification
function sendWhatsAppNotification(message, order) {
    try {
        // Create WhatsApp URL with pre-filled message
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${ADMIN_CONFIG.whatsappNumber}?text=${encodedMessage}`;
        
        // For demonstration, we'll show a notification and provide the WhatsApp link
        showOrderNotificationToUser(whatsappUrl, order);
        
        console.log('WhatsApp notification prepared:', whatsappUrl);
        
    } catch (error) {
        console.error('Error sending WhatsApp notification:', error);
    }
}

// Show notification to user with option to contact admin directly
function showOrderNotificationToUser(whatsappUrl, order) {
    // Create notification popup
    const notification = document.createElement('div');
    notification.className = 'order-notification-popup';
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-header">
                <i class="fas fa-check-circle"></i>
                <h3>¡Pedido Enviado Exitosamente!</h3>
            </div>
            <div class="notification-body">
                <p><strong>ID del Pedido:</strong> ${order.id}</p>
                <p>Tu pedido ha sido registrado y la administradora será notificada automáticamente.</p>
                <p>También puedes contactarla directamente por WhatsApp:</p>
            </div>
            <div class="notification-actions">
                <a href="${whatsappUrl}" target="_blank" class="whatsapp-btn">
                    <i class="fab fa-whatsapp"></i>
                    Contactar por WhatsApp
                </a>
                <button onclick="closeNotification()" class="close-btn">
                    Cerrar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-close after 10 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 10000);
}

// Close notification popup
function closeNotification() {
    const notification = document.querySelector('.order-notification-popup');
    if (notification) {
        notification.remove();
    }
}

// Send email notification (placeholder for future implementation)
function sendEmailNotification(order) {
    // This would require a backend service to send emails
    // For now, we'll just log it
    console.log('Email notification would be sent for order:', order.id);
    
    // In a real implementation, you would call a backend API:
    // fetch('/api/send-notification-email', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ order, adminEmail: ADMIN_CONFIG.email })
    // });
}

// Store notification for admin panel
function storeNotificationForAdmin(order) {
    try {
        let notifications = JSON.parse(localStorage.getItem('adminNotifications') || '[]');
        
        const notification = {
            id: Date.now(),
            orderId: order.id,
            type: 'new_order',
            message: `Nuevo pedido de ${order.customerName}`,
            timestamp: new Date().toISOString(),
            read: false,
            order: order
        };
        
        notifications.unshift(notification); // Add to beginning
        
        // Keep only last 50 notifications
        if (notifications.length > 50) {
            notifications = notifications.slice(0, 50);
        }
        
        localStorage.setItem('adminNotifications', JSON.stringify(notifications));
        
        // Update notification badge if admin panel is open
        updateNotificationBadge();
        
    } catch (error) {
        console.error('Error storing admin notification:', error);
    }
}

// Update notification badge in admin panel
function updateNotificationBadge() {
    try {
        const notifications = JSON.parse(localStorage.getItem('adminNotifications') || '[]');
        const unreadCount = notifications.filter(n => !n.read).length;
        
        // Update badge if it exists
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'block' : 'none';
        }
        
    } catch (error) {
        console.error('Error updating notification badge:', error);
    }
}

// Get delivery time text
function getDeliveryTimeText(timeValue) {
    const timeMap = {
        'morning': 'Mañana (8:00 - 12:00)',
        'afternoon': 'Tarde (12:00 - 18:00)',
        'evening': 'Noche (18:00 - 20:00)'
    };
    return timeMap[timeValue] || 'No especificada';
}

// Initialize notification system
document.addEventListener('DOMContentLoaded', () => {
    updateNotificationBadge();
});

// Navigate to product detail page
function goToProductDetail(productId, productName) {
    const url = `producto-detalle.html?id=${productId}&name=${encodeURIComponent(productName)}`;
    window.location.href = url;
}

// Make function global for onclick handlers
window.goToProductDetail = goToProductDetail;
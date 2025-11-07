// ===== PRODUCT DETAIL PAGE FUNCTIONALITY =====

// Get product ID from URL parameters
function getProductIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// Get product name from URL parameters (fallback)
function getProductNameFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('name');
}

// Load product details
function loadProductDetail() {
    const productId = getProductIdFromUrl();
    const productName = getProductNameFromUrl();
    
    if (!productId && !productName) {
        showError('Producto no encontrado');
        return;
    }

    // Get product from database
    let product = null;
    
    if (productId) {
        product = db.getProducts().find(p => p.id === productId);
    } else if (productName) {
        product = db.getProducts().find(p => p.name.toLowerCase() === productName.toLowerCase());
    }

    if (!product) {
        // If not found in database, create a default product based on name
        product = createDefaultProduct(productName || productId);
    }

    if (product) {
        displayProductDetail(product);
        loadFlavors(product);
        loadRelatedProducts(product);
        setupWhatsAppLink(product);
    } else {
        showError('Producto no encontrado');
    }
}

// Create default product for common products
function createDefaultProduct(name) {
    const defaultProducts = {
        'tortas': {
            id: 'tortas-artesanales',
            name: 'Tortas Artesanales',
            category: 'tortas',
            price: 90,
            description: 'Nuestras tortas artesanales son elaboradas con ingredientes frescos y de la más alta calidad. Perfectas para celebraciones familiares, cumpleaños y ocasiones especiales.',
            image: '1.jpg',
            flavors: ['Chocolate', 'Vainilla', 'Fresa', 'Tres Leches', 'Red Velvet', 'Zanahoria', 'Limón', 'Coco'],
            sizes: ['Personal (6 porciones)', 'Mediana (12 porciones)', 'Grande (20 porciones)', 'Extra Grande (30 porciones)'],
            features: ['Ingredientes frescos', 'Múltiples sabores', 'Hechas a mano', 'Decoración personalizada']
        },
        'cookies': {
            id: 'crumbl-cookies',
            name: 'Crumbl Cookies',
            category: 'cookies',
            price: 12,
            description: 'Nuestras galletas hechas a mano desde casa, ideales para compartir entre amigos o familia. Cada galleta es única y deliciosa.',
            image: 'crumblcookis.jpg',
            flavors: ['Chocolate Chip', 'Vainilla', 'Avena y Pasas', 'Mantequilla', 'Coco', 'Almendras'],
            sizes: ['Individual', 'Pack de 6', 'Pack de 12', 'Pack de 24'],
            features: ['Hechas en casa', 'Ingredientes naturales', 'Textura perfecta', 'Sabor casero']
        },
        'postres-frios': {
            id: 'postres-frios',
            name: 'Postres Fríos',
            category: 'frios',
            price: 45,
            description: 'Una variedad de postres fríos, como ser flan, gelatinas y carlotas. De muy buena calidad y sabor refrescante.',
            image: 'flin.jpg',
            flavors: ['Flan de Vainilla', 'Flan de Caramelo', 'Gelatina de Fresa', 'Gelatina de Limón', 'Carlota de Limón', 'Carlota de Chocolate'],
            sizes: ['Individual', 'Familiar (4 porciones)', 'Grande (8 porciones)'],
            features: ['Refrescantes', 'Perfectos para el calor', 'Sabores tradicionales', 'Textura cremosa']
        }
    };

    // Try to match by name
    const key = Object.keys(defaultProducts).find(k => 
        name.toLowerCase().includes(k) || 
        defaultProducts[k].name.toLowerCase().includes(name.toLowerCase())
    );

    return key ? defaultProducts[key] : null;
}

// Display product detail
function displayProductDetail(product) {
    // Update page title and breadcrumb
    document.title = `${product.name} - DulceVipe`;
    document.getElementById('productBreadcrumb').textContent = product.name;
    document.getElementById('productDetailTitle').textContent = product.name;
    document.getElementById('productDetailSubtitle').textContent = product.description;

    // Create main product info
    const mainInfo = document.getElementById('productMainInfo');
    mainInfo.innerHTML = `
        <div class="product-detail-card">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x300/FF69B4/FFFFFF?text=${encodeURIComponent(product.name)}'">
                <div class="product-badge">
                    <i class="fas fa-star"></i>
                    ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </div>
            </div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <div class="product-price-range">
                    <span class="price-label">Precio desde:</span>
                    <span class="price-value">Bs. ${product.price}</span>
                </div>
                <div class="product-description">
                    <p>${product.description}</p>
                </div>
                ${product.features ? `
                <div class="product-features">
                    <h4><i class="fas fa-check-circle"></i> Características:</h4>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
                ${product.sizes ? `
                <div class="product-sizes">
                    <h4><i class="fas fa-ruler"></i> Tamaños Disponibles:</h4>
                    <div class="sizes-list">
                        ${product.sizes.map(size => `<span class="size-tag">${size}</span>`).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        </div>
    `;
}

// Load and display flavors
function loadFlavors(product) {
    const flavorsGrid = document.getElementById('flavorsGrid');
    
    if (!product.flavors || product.flavors.length === 0) {
        flavorsGrid.innerHTML = `
            <div class="no-flavors">
                <i class="fas fa-info-circle"></i>
                <p>Contáctanos para conocer los sabores disponibles</p>
            </div>
        `;
        return;
    }

    flavorsGrid.innerHTML = product.flavors.map((flavor, index) => `
        <div class="flavor-card" data-flavor="${flavor}">
            <div class="flavor-icon">
                <i class="fas fa-cookie-bite"></i>
            </div>
            <div class="flavor-info">
                <h4>${flavor}</h4>
                <p>Delicioso sabor ${flavor.toLowerCase()}</p>
            </div>
            <div class="flavor-actions">
                <button class="select-flavor-btn" onclick="selectFlavor('${flavor}', '${product.name}')">
                    <i class="fas fa-plus"></i>
                    Seleccionar
                </button>
            </div>
        </div>
    `).join('');
}

// Select flavor functionality
function selectFlavor(flavor, productName) {
    // Add visual feedback
    const flavorCard = document.querySelector(`[data-flavor="${flavor}"]`);
    flavorCard.classList.add('selected');
    
    // Update WhatsApp link with selected flavor
    updateWhatsAppWithFlavor(productName, flavor);
    
    // Show success message
    showMessage(`¡Sabor ${flavor} seleccionado! Puedes hacer tu pedido ahora.`, 'success');
    
    // Scroll to order section
    document.querySelector('.order-section').scrollIntoView({ behavior: 'smooth' });
}

// Update WhatsApp link with selected flavor
function updateWhatsAppWithFlavor(productName, flavor) {
    const message = `Hola! Me interesa hacer un pedido de ${productName} sabor ${flavor}. ¿Podrían darme más información sobre precios y disponibilidad?`;
    const whatsappUrl = `https://wa.me/59167219778?text=${encodeURIComponent(message)}`;
    document.getElementById('whatsappOrderBtn').href = whatsappUrl;
}

// Setup initial WhatsApp link
function setupWhatsAppLink(product) {
    const message = `Hola! Me interesa hacer un pedido de ${product.name}. ¿Podrían darme más información sobre precios y disponibilidad?`;
    const whatsappUrl = `https://wa.me/59167219778?text=${encodeURIComponent(message)}`;
    document.getElementById('whatsappOrderBtn').href = whatsappUrl;
}

// Load related products
function loadRelatedProducts(product) {
    const relatedGrid = document.getElementById('relatedProductsGrid');
    const allProducts = db.getProducts();
    
    // Get products from same category, excluding current product
    let relatedProducts = allProducts.filter(p => 
        p.category === product.category && p.id !== product.id
    );
    
    // If not enough, add products from other categories
    if (relatedProducts.length < 3) {
        const otherProducts = allProducts.filter(p => 
            p.category !== product.category && p.id !== product.id
        );
        relatedProducts = [...relatedProducts, ...otherProducts];
    }
    
    // Limit to 3 products
    relatedProducts = relatedProducts.slice(0, 3);
    
    if (relatedProducts.length === 0) {
        relatedGrid.innerHTML = `
            <div class="no-related">
                <i class="fas fa-info-circle"></i>
                <p>No hay productos relacionados disponibles</p>
            </div>
        `;
        return;
    }

    relatedGrid.innerHTML = relatedProducts.map(p => `
        <div class="related-product-card" onclick="goToProduct('${p.id}', '${p.name}')">
            <div class="related-product-image">
                <img src="${p.image || 'https://via.placeholder.com/200x150/FF69B4/FFFFFF?text=' + encodeURIComponent(p.name)}" 
                     alt="${p.name}" 
                     onerror="this.src='https://via.placeholder.com/200x150/FF69B4/FFFFFF?text=${encodeURIComponent(p.name)}'">
            </div>
            <div class="related-product-info">
                <h4>${p.name}</h4>
                <p class="related-price">Desde Bs. ${p.price}</p>
                <p class="related-category">${p.category}</p>
            </div>
        </div>
    `).join('');
}

// Navigate to another product
function goToProduct(productId, productName) {
    window.location.href = `producto-detalle.html?id=${productId}&name=${encodeURIComponent(productName)}`;
}

// Show error message
function showError(message) {
    document.getElementById('productDetailTitle').textContent = 'Error';
    document.getElementById('productDetailSubtitle').textContent = message;
    
    document.getElementById('productMainInfo').innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-triangle"></i>
            <h3>Producto no encontrado</h3>
            <p>${message}</p>
            <a href="productos.html" class="back-btn">
                <i class="fas fa-arrow-left"></i>
                Volver a Productos
            </a>
        </div>
    `;
}

// Show success message
function showMessage(message, type = 'info') {
    // Create or update message element
    let messageEl = document.getElementById('tempMessage');
    if (!messageEl) {
        messageEl = document.createElement('div');
        messageEl.id = 'tempMessage';
        messageEl.className = `temp-message ${type}`;
        document.body.appendChild(messageEl);
    }
    
    messageEl.textContent = message;
    messageEl.className = `temp-message ${type} show`;
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        messageEl.classList.remove('show');
    }, 3000);
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadProductDetail();
});

// Make functions global for onclick handlers
window.selectFlavor = selectFlavor;
window.goToProduct = goToProduct;
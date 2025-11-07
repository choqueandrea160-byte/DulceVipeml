// Force images to load properly
document.addEventListener('DOMContentLoaded', function() {
    console.log('Force images script loaded');
    
    // Wait a bit for the products to load
    setTimeout(() => {
        const productImages = document.querySelectorAll('.product-image img');
        console.log('Found product images:', productImages.length);
        
        productImages.forEach((img, index) => {
            console.log(`Image ${index}:`, img.src);
            
            // Force reload if image failed
            img.addEventListener('error', function() {
                console.error('Image failed to load:', this.src);
                // Try to reload the image
                const originalSrc = this.src;
                this.src = '';
                setTimeout(() => {
                    this.src = originalSrc;
                }, 100);
            });
            
            // Log when image loads successfully
            img.addEventListener('load', function() {
                console.log('Image loaded successfully:', this.src);
            });
        });
        
        // Also check if products grid has content
        const productsGrid = document.getElementById('productsGrid');
        if (productsGrid) {
            console.log('Products grid content:', productsGrid.innerHTML.length > 0 ? 'Has content' : 'Empty');
            console.log('Products grid children:', productsGrid.children.length);
        }
    }, 1000);
});
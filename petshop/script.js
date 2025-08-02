function filterProducts(category) {
      const products = document.querySelectorAll('.product-card');
      products.forEach(product => {
        const cat = product.getAttribute('data-category');
        product.style.display = (category === 'all' || cat === category) ? 'block' : 'none';
      });
    }
    window.onload = () => filterProducts('all');
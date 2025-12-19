fetch("http://localhost:5000/api/products/featured")
  .then(res => res.json())
  .then(products => {
    const container = document.getElementById("featured-products");

    if (!products || products.length === 0) {
      container.innerHTML = `<p class="text-center text-gray-500">No featured products yet.</p>`;
      return;
    }

    container.innerHTML = products.map(product => `
      <div class="bg-white rounded-xl shadow-soft overflow-hidden group hover:shadow-lg transition-smooth">
        <div class="aspect-square overflow-hidden">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
        </div>
        <div class="p-6 text-center">
          <h3 class="text-lg font-semibold text-primary mb-2">${product.name}</h3>
          <p class="text-text-secondary text-sm mb-3">${product.description || ""}</p>
          <div class="flex items-center justify-between">
            <span class="text-xl font-semibold text-primary">$${product.price}</span>
            <a href="pages/product_detail.html?id=${product._id}" class="px-4 py-2 bg-primary text-white hover:bg-primary-600 transition-smooth rounded-lg text-sm font-medium">
              View
            </a>
          </div>
        </div>
      </div>
    `).join("");
  })
  .catch(err => {
    console.error(err);
    document.getElementById("featured-products").innerHTML =
      `<p class="text-center text-red-500">Failed to load featured products.</p>`;
  });

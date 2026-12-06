(() => {
  const grid = document.getElementById("store-products");
  const sort = document.getElementById("store-sort");
  if (!grid || !sort) return;

  const originalOrder = Array.from(grid.children);
  sort.addEventListener("change", () => {
    const products = [...originalOrder];
    if (sort.value === "price-low") {
      products.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    } else if (sort.value === "price-high") {
      products.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    }
    products.forEach((product) => grid.appendChild(product));
  });
})();
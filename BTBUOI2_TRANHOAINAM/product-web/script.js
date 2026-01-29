let allProducts = [];
let filteredProducts = [];

fetch('./db.json')
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    filteredProducts = data;
    renderTable(filteredProducts);
  })
  .catch(err => console.error(err));

function renderTable(products) {
  const tbody = document.getElementById('product-list');
  tbody.innerHTML = '';

  products.forEach(p => {
    const row = `
      <tr>
        <td>
          <img src="${p.images[0]}" width="80">
        </td>
        <td>${p.title}</td>
        <td>${p.price}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

/* 1️⃣ TÌM KIẾM THEO TÊN (oninput / onChanged) */
function searchProduct() {
  const keyword = document
    .getElementById('searchInput')
    .value
    .toLowerCase();

  filteredProducts = allProducts.filter(p =>
    p.title.toLowerCase().includes(keyword)
  );

  renderTable(filteredProducts);
}

/* 2️⃣ SẮP XẾP THEO TÊN */
function sortByName(asc) {
  filteredProducts.sort((a, b) =>
    asc
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  );

  renderTable(filteredProducts);
}

/* 3️⃣ SẮP XẾP THEO GIÁ */
function sortByPrice(asc) {
  filteredProducts.sort((a, b) =>
    asc ? a.price - b.price : b.price - a.price
  );

  renderTable(filteredProducts);
}

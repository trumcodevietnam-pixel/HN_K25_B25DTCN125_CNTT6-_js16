let products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 25000000,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    name: "Samsung S23",
    price: 20000000,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    name: "Macbook M2",
    price: 30000000,
    image: "https://via.placeholder.com/150",
  },
];

let productList = document.getElementById("productList");
let searchBtn = document.getElementById("searchBtn");

function displayProducts(list) {
  productList.innerHTML = "";

  list.forEach(function (product) {
    let col = document.createElement("div");
    col.className = "col-md-4 mb-3";

    col.innerHTML = `
        <div class="card">
            <img src="${product.image}" class="card-img-top">
            <div class="card-body">
                <h5>${product.name}</h5>
                <p>Giá: ${product.price} VND</p>
            </div>
        </div>
        `;

    productList.appendChild(col);
  });
}

displayProducts(products);

searchBtn.addEventListener("click", function () {
  let keyword = document.getElementById("searchInput").value.toLowerCase();

  let result = products.filter(function (product) {
    return product.name.toLowerCase().includes(keyword);
  });

  displayProducts(result);
});

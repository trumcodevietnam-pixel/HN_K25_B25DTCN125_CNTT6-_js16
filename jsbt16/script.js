const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggle");

toggleBtn.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
});
function countCharacters() {
  let text = document.getElementById("textInput").value;

  let count = text.length;

  document.getElementById("result").innerText = "Số ký tự là: " + count;
}
let products = [
  { id: 1, name: "iPhone 15", category: "Điện thoại" },
  { id: 2, name: "Samsung S23", category: "Điện thoại" },
  { id: 3, name: "Macbook M2", category: "Laptop" },
  { id: 4, name: "Dell XPS", category: "Laptop" },
  { id: 5, name: "Tai nghe", category: "Phụ kiện" },
];

let productList = document.getElementById("productList");
let filterBtn = document.getElementById("filterBtn");

filterBtn.addEventListener("click", function () {
  let selectedCategory = document.getElementById("category").value;

  let filteredProducts;

  if (selectedCategory === "all") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(function (product) {
      return product.category === selectedCategory;
    });
  }

  displayProducts(filteredProducts);
});

function displayProducts(list) {
  productList.innerHTML = "";

  list.forEach(function (product) {
    let li = document.createElement("li");

    li.innerText = product.name + " - " + product.category;

    productList.appendChild(li);
  });
}

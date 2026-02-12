const productsList = document.querySelector("#products-list");
const productCount = document.querySelector("#product-count");
const productDetails = document.querySelector("#product-details");

export const renderProducts = (products) => {
  productsList.innerHTML = "";
  productCount.textContent = products.length;

  products.forEach((product) => {
    const li = document.createElement("li");

    const img = document.createElement("img");
    img.src = product.thumbnail;
    img.alt = product.title;

    const h3 = document.createElement("h3");
    h3.textContent = product.title;

    const p = document.createElement("p");
    p.textContent = product.price;

    li.append(img, h3, p);
    li.dataset.productId = product.id;

    productsList.append(li);
  });
};

export const renderProductDetails = (product) => {
  productDetails.classList.remove("hidden");
  productDetails.removeAttribute("hidden");
  productDetails.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = product.title;

  const img = document.createElement("img");
  img.src = product.thumbnail;
  img.alt = product.title;

  const price = document.createElement("p");
  price.textContent = product.price;

  const description = document.createElement("p");
  description.textContent = product.description;

  const rating = document.createElement("p");
  rating.textContent = product.rating;

  productDetails.append(title, img, price, description, rating);
};

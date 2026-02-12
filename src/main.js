import { getProductById, getProducts, searchProducts } from "./fetch-helpers.js";
import { renderProducts, renderProductDetails } from "./dom-helpers.js";

const error = document.querySelector("#error-message");
const productsList = document.querySelector("#products-list");
const form = document.querySelector("#search-form");
const queryInput = document.querySelector("#query");

getProducts()
  .then((result) => {
    error.textContent = "";
    if (result.data === null) {
      throw result.error;
    }
    renderProducts(result.data);
  })
  .catch((err) => {
    error.textContent = err.message;
  });

productsList.addEventListener("click", (event) => {
  error.textContent = "";
  const li = event.target.closest("li");
  if (!li) return;

  const id = li.dataset.productId;
  if (!id) return;

  getProductById(id)
    .then((result) => {
      if (result.data === null) {
        throw result.error;
      }
      renderProductDetails(result.data);
    })
    .catch((err) => {
      error.textContent = err.message;
    });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  error.textContent = "";

  const query = queryInput.value.trim();
  const result = await searchProducts(query);

  if (result.error) {
    error.textContent = result.error.message;
    return;
  }

  renderProducts(result.data);
  form.reset();
});

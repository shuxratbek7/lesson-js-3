window.addEventListener('DOMContentLoaded', () => {
    // selectors
    const loadingContainer = document.querySelector('.loading-container');
    const productsContainer = document.querySelector('.container');
    const categoriesContainer = document.querySelector('.categories');
    const searchInp = document.querySelector('.search-box input');
    const emptyContainer = document.querySelector('.empty-container');

    const API = "http://localhost:3000";
    const PRODUCTS_ENDPOINT = 'products';
    const ORDERS_ENDPOINT = "orders";

    const categories = ["All"];
    const productsData = [];
    const cartProductsData = [];

    // get products function
    function showCategories(data) {
        categoriesContainer.innerHTML = "";

        data.map((item) => {
            categories.push(item.category);
        });
        const newCategories = new Set(categories);
        newCategories.forEach((cat) => {
            const button = document.createElement("button");
            if (cat.toLocaleLowerCase() == "all") {
                button.classList.add("active");
            }
            button.textContent = cat;
            categoriesContainer.append(button);


            button.addEventListener("click", () => filterByCat(button));
        });
    }
    // filtered by category button 
    function filterByCat(btn) {
        // remove active class 
        const allBtns = categoriesContainer.querySelectorAll("button");
        allBtns.forEach((btn) => btn.classList.remove("active"));

        // add active class 
        btn.classList.add("active");
        const filteredData = productsData.filter((item) => {
            let cat = btn.textContent.toLowerCase();
            if (cat === "all") return true;
            return item.category.toLowerCase() === cat;

        });
        showProducts(filteredData)
    }

    // get products function 
    async function getProducts(api) {
        try {
            loadingContainer.classList.add("active");
            const res = await fetch(api);
            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }
            const data = await res.json();
            productsData.push(...data);
            showProducts(productsData);
            showCategories(data);
        } catch (err) {
            console.error(err.message);
        } finally {
            loadingContainer.classList.remove("active");
        }
    }
    getProducts(`${API}/${PRODUCTS_ENDPOINT}`);

    // show products function
    function showProducts(data) {
        productsContainer.innerHTML = "";
        emptyContainer.classList.remove("active");

        if (data.length === 0) {
            emptyContainer.classList.add("active");
            return;
        }

        data.forEach((item, i) => {
            const { title, image, price, category } = item;
            let count = 1;

            const div = document.createElement("div");
            div.classList.add("item");

            div.innerHTML = `
           <div class="item-img">
            <img
              src="${image}"
              alt="${title}">
          </div>
          <h3 class="item-title">Title: ${title}</h3>
          <p class="item-price">Price: ${price}$</p>
          <p class="item-category">Category: ${category}</p>
          <div>
            <button id="decBtn">-</button>
            <span id="qty">1</span>
            <button id="incBtn">+</button>
            <button id="addToCartBtn">Add to cart</button>
          </div>
           `;

            productsContainer.append(div);

            const decBtn = div.querySelector("#decBtn");
            const incBtn = div.querySelector("#incBtn");
            const qty = div.querySelector("#qty");
            const addToCartBtn = div.querySelector("#addToCartBtn");

            decBtn.addEventListener("click", () => {
                if (count > 1) {
                    count--;
                    qty.textContent = count;
                }
            });

            incBtn.addEventListener("click", () => {
                count++;
                qty.textContent = count;
            });

            addToCartBtn.addEventListener("click", () =>{
                cartProductsData.push({...item, count});
                count = 1;
                qty.textContent = count;

                console.log("Savatchaga qo'shildi ");
                console.log(cartProductsData);
                
                
            });
        });
    }

    // search products function
    searchInp.addEventListener("input", (e) => {
        let text = e.target.value.toLowerCase();
        const filteredData = productsData.filter((item) =>
            item.title.toLowerCase().includes(text),
        );
        showProducts(filteredData);
    });
});
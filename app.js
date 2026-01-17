
const categoryBtns = document.getElementById('category-btns');

let category = ['All', ...new Set(clothesProducts.map(p => p.category))];

function renderCategoryBtn() {
    category.forEach(cat => {
        let btn = document.createElement('button');
        btn.dataset.category = cat;
        btn.textContent = cat;

        if (cat == 'All') btn.classList.add('active');

        btn.addEventListener('click', (e) => {
            document.querySelectorAll('#category-btns button').forEach(btn => btn.classList.remove('active'))
            e.target.classList.add('active');
            filterCategory(cat);
        })

        categoryBtns.appendChild(btn);
    })
}

function filterCategory(category) {
    let filterCategory = category == 'All' ? clothesProducts : clothesProducts.filter(c => c.category == category);
    renderProducts(filterCategory)
}

function renderProducts(list = clothesProducts) {
    const productContainer = document.getElementById('productContainer');
    productContainer.innerHTML = "";

    list.forEach(product => {
        let productCard = document.createElement('div');
        productCard.classList.add('productCard');

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p><b>Price:</b>₹${product.price}</p>
            <div class="bottom">
                <p><b>Category:</b>${product.category}</p>
                <div class="btn">
                    <button onclick="openProduct(${product.id})">View More</button>
                </div>
            </div>
            </div>
        `;
        productContainer.appendChild(productCard)
    })
}


function openProduct(id){
    window.location.href = `product_details.html?id=${id}`;
}

renderCategoryBtn();
renderProducts();
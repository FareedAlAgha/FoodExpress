const meals = [

    {
        name: "Classic Burger",
        price: 12,
        category: "Burger",
        image: "https://picsum.photos/400?1"
    },

    {
        name: "Pepperoni Pizza",
        price: 18,
        category: "Pizza",
        image: "https://picsum.photos/400?2"
    },

    {
        name: "Chicken Wrap",
        price: 10,
        category: "Burger",
        image: "https://picsum.photos/400?3"
    },

    {
        name: "Mojito Drink",
        price: 6,
        category: "Drinks",
        image: "https://picsum.photos/400?4"
    },

    {
        name: "Chocolate Cake",
        price: 8,
        category: "Desserts",
        image: "https://picsum.photos/400?5"
    },

    {
        name: "Fries Box",
        price: 5,
        category: "Burger",
        image: "https://picsum.photos/400?6"
    }

];

const container = document.getElementById("productsContainer");

const cartCount = document.getElementById("cartCount");

const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter-btn");

let cart = 0;

function displayMeals(items) {

    container.innerHTML = "";

    items.forEach(meal => {

        container.innerHTML += `

            <div class="col-md-4 mb-4">

                <div class="card h-100">

                    <img src="${meal.image}"
                         class="card-img-top">

                    <div class="card-body text-center">

                        <h5>${meal.name}</h5>

                        <p>${meal.category}</p>

                        <p class="price">

                            $${meal.price}

                        </p>

                        <button class="btn btn-warning add-btn">

                            Add To Cart

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}

displayMeals(meals);

document.addEventListener("click", function(e){

    if(e.target.classList.contains("add-btn")){

        cart++;

        cartCount.textContent = cart;

    }

});

filterButtons.forEach(button => {

    button.addEventListener("click", function(){

        const category = this.dataset.category;

        if(category === "All"){

            displayMeals(meals);

        }else{

            const filtered = meals.filter(meal => {

                return meal.category === category;

            });

            displayMeals(filtered);

        }

    });

});

searchInput.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    const filtered = meals.filter(meal => {

        return meal.name.toLowerCase().includes(value);

    });

    displayMeals(filtered);

});
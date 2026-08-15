const searchInput = document.querySelector(".search-box input");

const searchButton = document.querySelector(".search-box button");

const modal = document.querySelector(".modal");

const modalBody = document.querySelector(".modal-body");

const drinksContainer = document.querySelector(".drinks-container");

const closeModal = document.querySelector(".close-modal");

const favoritesButton = document.querySelector("#favorites-button")



let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

console.log("Favorites:",favorites);




let timer;

searchInput.addEventListener("input",function() {

    clearTimeout(timer);
    timer = setTimeout(function() {

        searchDrinks();
    },500);
})


function searchDrinks() {

    const drinkName = searchInput.value.trim();

    if (drinkName === "") {
        drinksContainer.innerHTML = "";
        return;
    }

    searchButton.textContent = "در حال جستجو...";
    searchButton.disabled = true;

    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${drinkName}`)

        .then(function(response) {
            return response.json();
        })

        .then(function(data) {

            drinksContainer.innerHTML = "";

            if (!data.drinks) {

                drinksContainer.innerHTML =
                    "<p>نوشیدنی پیدا نشد.</p>";

                searchButton.textContent = "جستجو / Search";
                searchButton.disabled = false;

                return;
            }

            data.drinks.forEach(function(drink) {

                createDrinkCard(drink);

            });

            searchButton.textContent = "جستجو / Search";
            searchButton.disabled = false;

        })

        .catch(function(error) {

            console.log(error);

            searchButton.textContent = "جستجو / Search";
            searchButton.disabled = false;

        });
}

         function createDrinkCard(drink) {

            const card = document.createElement("div");
            card.classList.add("drink-card")

            card.innerHTML = 
            `<button class="favorite-button">❤️</button>
            <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}"> <h2>${drink.strDrink}</h2> <button class="details-button">مشاهده جزئیات</button>`;
            const detailsButton = card.querySelector(".details-button");

const favoriteButton = card.querySelector(".favorite-button");

const isFavorite = favorites.some(function(item) {
    return item.idDrink === drink.idDrink;
});

if (isFavorite) {
    favoriteButton.classList.add("active");
}

favoriteButton.addEventListener("click", function() {

    const index = favorites.findIndex(function(item) {
        return item.idDrink === drink.idDrink;
    });

    if (index === -1) {

        favorites.push(drink);

        favoriteButton.classList.add("active");

    } else {

        favorites.splice(index, 1);

        favoriteButton.classList.remove("active");

        if (searchInput.value.trim() === "") {
            card.remove();
        }
    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

});

            detailsButton.addEventListener("click", function(){

                const ingredients = []; 

                for (let i = 1; i<= 15; i++) {

                    const ingredient = drink[`strIngredient${i}`];
                    const measure = drink[`strMeasure${i}`];

                    if(ingredient) {
                        ingredients.push(`${measure || ""} ${ingredient}`);
                    }
                }

                modalBody.innerHTML = `<h2>${drink.strDrink}</h2>
                
                <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">

                <h3>مواد لازم</h3>

                <ul>
                
                ${ingredients.map(function(item){

                    return `<li>${item}</li>`;
                }).join("")}
                
                </ul>
                
                <h3>طرز تهیه</h3>
                <p>${drink.strInstructions}</p>`;

                modal.style.display = "flex";
            });

            drinksContainer.appendChild(card);
        }

   
function showFavorites() {
    drinksContainer.innerHTML = "";

    if (favorites.length === 0) {

        drinksContainer.innerHTML = "<p>هنوز نوشیدنی ای به علاقه مندی ها اضافه نکرده اید.</p>";
        return;
    }

    favorites.forEach(function(drink) {

        createDrinkCard(drink)
    });
}
           



closeModal.addEventListener("click",function(){

    modal.style.display = "none"
})

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        clearTimeout(timer);
        searchDrinks();
    }
});

searchButton.addEventListener("click",function(){
    searchDrinks();
});

favoritesButton.addEventListener("click",function() {

    showFavorites();
});


 
const searchBtn = document.querySelector(".search-btn");
const clearBtn = document.querySelector(".reset-btn");

function search() {
  fetch("travel_recommendation_api.json")
    .then((response) => response.json)
    .then((data) => {
      
    });
}

function clear() {
    
}

searchBtn.addEventListener("click",search);
clearBtn.addEventListener("click", clear);



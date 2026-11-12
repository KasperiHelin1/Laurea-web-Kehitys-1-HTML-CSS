
const apiKey = ""; // Korvaa tämä omalla OMDb API -avaimellasi

const form = document.getElementById("movie-form");
const movieInput = document.getElementById("movie-input");
const searchResults = document.getElementById("search-results");
const watchlistTable = document.getElementById("table-body");
const randomButton = document.getElementById("random-nappi");
const randomResult = document.getElementById("random-result");

let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

//https://www.youtube.com/watch?v=37vxWr0WgQk Brocode tutorial
// Hakee elokuvat OMDb API:sta
async function searchMovies(movieName) {
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(movieName)}&type=movie`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (data.Response === "True") {
            showMovies(data.Search);
        } else {
            searchResults.textContent = data.Error;
        }
    } catch (error) {
        searchResults.textContent = "Elokuvien hakeminen epäonnistui.";
        console.error(error);
    }
}

// Näyttää APISTA haetut elokuvat
function showMovies(movies) {
    searchResults.innerHTML = "";

    movies.forEach(function(movie) {
        const div = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const year = document.createElement("p");
        year.textContent = movie.Year;

        const poster = document.createElement("img");
        poster.src = movie.Poster !== "N/A" ? movie.Poster : "images/no-image.png";
        poster.alt = movie.Title;

        const addButton = document.createElement("button");
        addButton.textContent = "Lisää katselulistalle";
        addButton.addEventListener("click", function() {
            addToWatchlist(movie);
        });

        div.appendChild(title);
        div.appendChild(year);
        div.appendChild(poster);
        div.appendChild(addButton);

        searchResults.appendChild(div);
    });
}

// Käynnistää haun lomakkeen lähettämisestä
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const movieName = movieInput.value.trim();

    if (movieName === "") {
        return;
    }

    searchMovies(movieName);
});

// Tallentaa katselulistan localStorageen
function saveWatchlist() {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

// Lisää elokuvan katselulistalle
async function addToWatchlist(movie) {
    const exists = watchlist.some(function(item) {
        return item.imdbID === movie.imdbID;
    });

    if (exists) {
        alert("Elokuva on jo katselulistalla.");
        return;
    }

    // Haetaan elokuvan tarkemmat tiedot APISTA

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${movie.imdbID}`;
    const response = await fetch(url);
    const data = await response.json();

    watchlist.push(data);


    saveWatchlist();
    showWatchlist();
}

function showWatchlist() {
    watchlistTable.innerHTML = "";

    watchlist.forEach(function(movie, index) {
        const tr = document.createElement("tr");

        const titleTd = document.createElement("td");
        titleTd.textContent = movie.Title;

        const ratingTd = document.createElement("td");
        ratingTd.textContent = movie.imdbRating || "N/A";

        const actionTd = document.createElement("td");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "X";
    deleteButton.classList.add("delete-button");

    deleteButton.addEventListener("click", function() {
        watchlist.splice(index, 1);
        saveWatchlist();
        showWatchlist();
});

        actionTd.appendChild(deleteButton);
        tr.appendChild(titleTd);
        tr.appendChild(ratingTd);
        tr.appendChild(actionTd);
        watchlistTable.appendChild(tr);
    });
}

showWatchlist();
// RAndom elokuvan arpominen katselulistalta
//BROCODE tutorial https://www.youtube.com/watch?v=K2upGO5Bb48
randomButton.addEventListener("click", function() {
    if (watchlist.length === 0) {
        randomResult.textContent = "Katselulista on tyhjä.";
        return;
    }

    const randomIndex = Math.floor(Math.random() * watchlist.length);
    const randomMovie = watchlist[randomIndex];
    randomResult.textContent = randomMovie.Title;
});
// API Key: 7f8a3fce
// Send Data Requests to: http://www.omdbapi.com/?apikey=[yourkey]&
// Example with search function: https://www.omdbapi.com/?apikey=7f8a3fce&s=alien

let currentMovies = [];


const movieListEl = document.querySelector(".movie-list");
const filterEl = document.getElementById("filter");
const searchForm = document.querySelector(".searchbar--find");
const searchInput = document.getElementById("search__input");

async function fetchMovies(searchTerm) {
    const response = await fetch(`https://www.omdbapi.com/?apikey=7f8a3fce&s=${searchTerm}`);
    const data = await response.json();
    
    if (data.Search) {
        currentMovies = data.Search;
        renderMovies(currentMovies);
    }
    
    else {
        movieListEl.innerHTML = `<p>No movies found!`
    }
}

fetchMovies();

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm !== "") {
        fetchMovies(searchTerm);
    }
});

filterEl.addEventListener("change" , function() {
    let sortedMovies = [...currentMovies];

    switch (filterEl.value) {
        case "az":
            sortedMovies.sort((a, b) =>
            a.Title.localeCompare(b.Title)
        );
        break;

        case "za":
            sortedMovies.sort((a, b) =>
            b.Title.localeCompare(a.Title)
        );
        break;

        case "new":
            sortedMovies.sort((a, b) =>
            Number(b.Year) - Number(a.Year)
        );
        break;

        case "old":
            sortedMovies.sort((a, b) =>
            Number(a.Year) - Number(b.Year)
        );
        break;

        default:
            return;
    }

    renderMovies(sortedMovies);
    
});

function renderMovies(movies) {
    movieListEl.innerHTML = movies
        .map((movie) => movieHTML(movie))
        .join("");
}

function showMovieInfo(title) {
    localStorage.setItem("title", title);
    window.location.href = `${window.location.origin}/user.html`;
}

function movieHTML(movie) {
    const poster =
        movie.Poster && movie.Poster !== "N/A"
        ? movie.Poster
        : "4.1Pics/Movie-reel.svg.png"

    return `<div class="movie">
                <div class="movie-card">
                    <div class="movie-card__container">
                        <h3 class="movie__name">${movie.Title}</h3>
                        <h4 class="movie__year">${movie.Year}</h4>
                        <figure class="movie__poster--wrapper">
                            <img class="movie__poster" src="${movie.Poster}" alt="" onerror="this.onerror=null; this.src='4.1Pics/Movie-reel.svg.png';">
                        </figure>
                        <button class="btn">Rent Now!</button>
                    </div>
                </div>
            </div>`;
}
const API_KEY = '3ef05d1eaffe8c1e96344ab5fa3bc1b7';
const randomPage = Math.floor(Math.random() * 100) + 1;

const APILINK = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${randomPage}`;
const SEARCHAPI = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=`;
const main = document.getElementById("section");
const form = document.getElementById("form");
const search = document.getElementById("query");

returnMovies(APILINK);

function returnMovies(url) {
    fetch(url)
        .then(res => res.json())
        .then(function(data) {
            console.log(data.results);
            if (data.results) {
                main.innerHTML = ''; 
                data.results.forEach(element => {
                    const parentDiv = document.createElement('div');
                    parentDiv.setAttribute('class','wrap');
                    const div_card = document.createElement('div');
                    const div_card2 = document.createElement('div');
                    div_card.setAttribute('class', 'card');
                    div_card.setAttribute('class', 'card2');

                    const image = document.createElement('img');
                    image.setAttribute('class', 'thumbnail');
                    image.src = element.poster_path 
                        ? `https://image.tmdb.org/t/p/w500/${element.poster_path}` 
                        : "placeholder.jpg"; 

                    const title = document.createElement('h3');
                    title.innerHTML = `${element.title}<br><h4>⭐${element.vote_average}</h4><br>
                    <a href="movie.html?id=${element.id}&title=${element.title}">REVIEWS</a>`;

                    div_card.appendChild(image);
                    div_card2.appendChild(title);
                    
                    
                    parentDiv.appendChild(div_card); 
                    parentDiv.appendChild(div_card2);
                    main.appendChild(parentDiv);
                });
            } else {
                main.innerHTML = '<p>No results found.</p>'; 
            }
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            main.innerHTML = '<p>There was an error fetching the movie data. Please try again later.</p>'; 
        });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    main.innerHTML = '';

    const searchItem = search.value;

    if (searchItem) {
        returnMovies(SEARCHAPI + encodeURIComponent(searchItem));
        search.value = "";
    }
});

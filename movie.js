window.onload = function() {
    const API_KEY = '3ef05d1eaffe8c1e96344ab5fa3bc1b7';  // Replace with your TMDB API Key
    const BASE_URL = 'https://api.themoviedb.org/3';
    const IMG_URL = 'https://image.tmdb.org/t/p/w500';

    const params = new URLSearchParams(window.location.search);
    const movieId = params.get('id'); // Get the TMDB Movie ID from the URL

    if (movieId) {
        const movieDetailsURL = `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`;

        fetch(movieDetailsURL)
            .then(res => res.json())
            .then(data => {
                document.getElementById('movieTitle').innerText = data.title;
                document.getElementById('moviePoster').src = data.poster_path 
                    ? IMG_URL + data.poster_path 
                    : "placeholder.jpg"; // Fallback image if no poster

                document.getElementById('movieRating').innerText = `Rating: ${data.vote_average}`;
                document.getElementById('movieDirector').innerText = `Director: Fetching...`; // Will update later
                document.getElementById('movieActors').innerText = `Actors: Fetching...`; // Will update later
                document.getElementById('movieRuntime').innerText = `Runtime: ${data.runtime} mins`;

                document.getElementById('movieYear').innerText = `Released: ${data.release_date}`;
                document.getElementById('movieGenre').innerText = `Genre: ${data.genres.map(g => g.name).join(', ')}`;
                document.getElementById('moviePlot').innerText = `Plot: ${data.overview}`;

                fetchMovieCredits(movieId); // Fetch director and actors separately
            })
            .catch(error => {
                console.error('Error fetching movie details:', error);
                document.getElementById('error').innerText = 'Failed to load movie details.';
            });
    } else {
        document.getElementById('error').innerText = 'Movie not found!';
    }

    function fetchMovieCredits(id) {
        const creditsURL = `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`;

        fetch(creditsURL)
            .then(res => res.json())
            .then(credits => {
                const director = credits.crew.find(member => member.job === "Director");
                const actors = credits.cast.slice(0, 5).map(actor => actor.name).join(', '); // Get top 5 actors

                document.getElementById('movieDirector').innerText = `Director: ${director ? director.name : "N/A"}`;
                document.getElementById('movieActors').innerText = `Actors: ${actors || "N/A"}`;
            })
            .catch(error => console.error('Error fetching movie credits:', error));
    }
};

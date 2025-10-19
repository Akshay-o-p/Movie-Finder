document.addEventListener('DOMContentLoaded', () => {
  const searchButton = document.getElementById('searchBtn');
  const result = document.getElementById('moviesContainer');

  searchButton.addEventListener('click', () => {
    const movieInput = document.getElementById('searchInput').value;

    if (!movieInput) {
      result.innerHTML = '<div class="no-results">Please enter a movie name.</div>';
      return;
    }

    result.innerHTML = '<div class="no-results">Searching for movies...</div>';

    setTimeout(() => {
      movieSearch(movieInput);
    }, 2000);
  });

  async function movieSearch(movieName) {
    try {
      const response = await fetch(`https://www.omdbapi.com/?apikey=14e82aca&s=${movieName}`);
      const data = await response.json();

      if (data.Response === "False") {
        throw new Error("No Movies Found");
      }
      console.log(data)
      displayMovies(data.Search);
    } catch (error) {
      result.innerHTML = '<div class="no-results">No movies found. Try a different search!</div>';
    }
  }

  function displayMovies(movies) {
    result.innerHTML = movies.map(movie => `
      <div class="movie-card">
        <img src="${movie.Poster !== "N/A" ? movie.Poster : 'no-image.jpg'}" class="movie-poster" alt="${movie.Title}">
        <div class="movie-info">
          <h3 class="movie-title">${movie.Title}</h3>
          <div class="movie-meta">
            <span class="movie-year">${movie.Year}</span>
          </div>
        </div>
      </div>
    `).join('');
  }
});

// Sample movie data
const movies = [
    { id: 1, title: "The Matrix", year: 1999, genre: "sci-fi", rating: "8.7/10", description: "A computer programmer discovers reality isn't what it seems and joins a rebellion against machines that have enslaved humanity.", featured: true ,image: "/images/img1.jpg" },
    { id: 2, title: "Inception", year: 2010, genre: "sci-fi", rating: "8.8/10", description: "A thief who enters people's dreams to steal secrets gets a chance to have his criminal record erased.", featured: true ,image: "/images/img2.jpg"},
    { id: 3, title: "The Dark Knight", year: 2008, genre: "action", rating: "9.0/10", description: "Batman faces his most dangerous adversary yet: the Joker, who plunges Gotham City into anarchy.", featured: true ,image: "/images/img3.jpg"},
    { id: 4, title: "Pulp Fiction", year: 1994, genre: "drama", rating: "8.9/10", description: "Multiple storylines weave together in this crime drama about Los Angeles criminals and their interconnected lives.",image: "/images/img4.jpg" },
    { id: 5, title: "The Shawshank Redemption", year: 1994, genre: "drama", rating: "9.3/10", description: "Two imprisoned men bond over several years, finding solace and eventual redemption through acts of common decency." ,image: "/images/img5.jpg"},
    { id: 6, title: "Goodfellas", year: 1990, genre: "drama", rating: "8.7/10", description: "The story of Henry Hill and his life in the mob, covering his relationship with his wife and his mob partners.",image: "/images/img6.jpg" },
    { id: 7, title: "The Godfather", year: 1972, genre: "drama", rating: "9.2/10", description: "The patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son." ,image: "/images/img7.jpg"},
    { id: 8, title: "Forrest Gump", year: 1994, genre: "comedy", rating: "8.8/10", description: "A man with a low IQ accomplishes great things in his life and is present during significant historic events." ,image: "/images/img8.jpg"},
    { id: 9, title: "The Avengers", year: 2012, genre: "action", rating: "8.0/10", description: "Earth's mightiest heroes must come together to stop an alien invasion threatening humanity.", latest: true ,image: "/images/img9.jpg"},
    { id: 10, title: "Titanic", year: 1997, genre: "romance", rating: "9.9/10", description: "A love story between a young aristocrat and a poor artist aboard the ill-fated R.M.S. Titanic." ,image: "/images/img10.jpg"},
    { id: 11, title: "The Exorcist", year: 1973, genre: "horror", rating: "8.0/10", description: "When a young girl becomes possessed by a demon, her mother seeks the help of two priests to save her." ,image: "/images/img11.jpg"},
    { id: 12, title: "Spider-Man: No Way Home", year: 2021, genre: "action", rating: "8.4/10", description: "Spider-Man faces villains from other dimensions when a spell goes wrong.", latest: true ,image: "/images/img12.jpg"}
];

function createMovieCard(movie) {
    return `
        <div class="movie-card" onclick="showMovieDetails(${movie.id})">
            <div class="movie-poster">
                <img src="${movie.image}" alt="${movie.title} Poster">
            </div>
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-year">${movie.year}</div>
                <div class="movie-rating">⭐ ${movie.rating}</div>
                <div class="movie-genre">${movie.genre.toUpperCase()}</div>
            </div>
        </div>
    `;
}

// Load featured movies
function loadFeaturedMovies() {
    const featuredContainer = document.getElementById('featuredMovies');
    if (!featuredContainer) return;
    const featuredMovies = movies.filter(movie => movie.featured);
    featuredContainer.innerHTML = featuredMovies.map(createMovieCard).join('');
}

// Load latest movies
function loadLatestMovies() {
    const latestContainer = document.getElementById('latestMovies');
    if (!latestContainer) return;
    const latestMovies = movies.filter(movie => movie.latest).concat(
        movies.filter(movie => !movie.latest && !movie.featured).slice(0, 4)
    );
    latestContainer.innerHTML = latestMovies.map(createMovieCard).join('');
}

// Load all movies
function loadAllMovies() {
    const allContainer = document.getElementById('allMovies');
    if (!allContainer) return;
    allContainer.innerHTML = movies.map(createMovieCard).join('');
}

// Load category movies
function loadCategoryMovies(genre = 'all') {
    const categoryContainer = document.getElementById('categoryMovies');
    if (!categoryContainer) return;
    const filteredMovies = genre === 'all' ? movies : movies.filter(movie => movie.genre === genre);
    categoryContainer.innerHTML = filteredMovies.map(createMovieCard).join('');
}

// Filter movies by genre
function filterMovies(genre) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    loadCategoryMovies(genre);
}

// Search movies
function searchMovies() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }

    const searchResults = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm) ||
        movie.genre.toLowerCase().includes(searchTerm) ||
        movie.year.toString().includes(searchTerm)
    );

    const allContainer = document.getElementById('allMovies');
    if (allContainer) {
        if (searchResults.length > 0) {
            allContainer.innerHTML = `
                <p style="color: #ff6b35; margin-bottom: 2rem;">
                    Found ${searchResults.length} result(s) for "${searchTerm}"
                </p>
            ` + searchResults.map(createMovieCard).join('');
        } else {
            allContainer.innerHTML = `
                <p style="color: #ff6b35; text-align: center; margin: 2rem 0;">
                    No movies found for "${searchTerm}". Try a different search term.
                </p>
            `;
        }
    }

    document.getElementById('searchInput').value = '';
}

// Show movie details (alert fallback since modal removed)
function showMovieDetails(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    alert(`${movie.title} (${movie.year})\n\nGenre: ${movie.genre}\nRating: ${movie.rating}\n\n${movie.description}`);
}

// Handle contact form submission
function submitForm(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    alert(`Thank you, ${name}! Your message has been received. We'll get back to you at ${email} soon.`);
    event.target.reset();
}

// Auto-load correct page content
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedMovies();
    loadLatestMovies();
    loadAllMovies();
    loadCategoryMovies();
});

// http://www.omdbapi.com/?t=Fight+Club&y=1999&plot=full
// http://www.omdbapi.com/?i=tt3896198&apikey=dbd0d760



// selectori
let movieTitle = document.querySelector(".title-input");
let searchBtn = document.querySelector(".search-btn");
let movieList = document.querySelector(".movieContainer");
let movies = [];

// let infoBtn = card.querySelector(".info");




function getMovie() {
  fetch(`http://www.omdbapi.com/?apikey=dbd0d760&t=Fight+Club&y=1999&plot=full&page=3`)
    .then((response) => {
      return response.json();      
      
    })
    .then(movie =>{
      
         console.log(movie);
        //  console.log(Object.entries(movie));
    })
//     .then(movie => {
//         console.log(Object.keys(movie))
// })    
    
    .catch((err) => {
      console.log(err);
    });
}

function getMoviesByTitle(title){
  fetch(`http://omdbapi.com/?s=${title}&type=movie&r=json&apikey=dbd0d760`)
  .then(response => response.json()) //
  .then(json => {
    if(json.Response === "False") {
      //Show error message
      movieList.innerHTML = `<li>${json.Error}</li>`; // display message "movie not found"
      return;
    }
    movies = json.Search;
    movieList.innerHTML = "";

    loadMovies(movies);
    
    console.log(json.Response)
})
  .catch(err => {
    console.log(err);
  });
}

function createCard(movie){

    let card = document.createElement('li');
    card.classList.add('movie')
    card.innerHTML = `<h3 class="title">${movie.Title}</h3>
    <h5 class="info">See Details</h5>
    <h4 class="year">Year: ${movie.Year}</h4>
    <img src=${movie.Poster} class="movie-poster">`;

    return card;

}

let movieListt = [];

function loadMovies(arr) {
  // let movies = document.querySelector(".movieContainer");
  arr
    .map((element) => {
      console.log(element.Title);
      // console.log(json.Response);
      return(createCard(element));
    })
    .forEach((element) => {
      movieList.appendChild(element);
    });
    


  // return movies;
}

searchBtn.addEventListener("click", () =>{
  let movie = movieTitle.value;
  getMoviesByTitle(movie)
})

function getMovieInfo(title){
  fetch(`http://omdbapi.com/?t=${title}&y=2005&type=movie&apikey=dbd0d760`)
  .then(response => response.json())
  .then(json => json.results)
}


movieList.addEventListener("click", (ev) =>{
  let obj = ev.target;
  if(obj.classList.contains("info")){
    console.log("test", obj.parentNode);
    console.log(obj.parentNode.firstChild );
    // getMovieInfo()
  }
})

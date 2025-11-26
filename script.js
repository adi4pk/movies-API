// http://www.omdbapi.com/?t=Fight+Club&y=1999&plot=full
// http://www.omdbapi.com/?i=tt3896198&apikey=dbd0d760



// selectori
let movieTitle = document.querySelector(".title-input");
let searchBtn = document.querySelector(".search-btn");
let movieList = document.querySelector(".movieContainer");
let movies = [];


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
  .then(response => response.json())
  .then(json => {
    movies = json.Search;
    movieList.innerHtml = "";
    movies.map((element) =>{
      console.log(element)
      createCard(element);
      console.log(element.Title);
    })
    .forEach((element) =>{
      movieList.append(element);
    })

    // console.log(movies[0].Title);
    // return movies;
  })
  .catch(err => {
    console.log(err);
  });
}

function createCard(movie){

    let card = document.createElement('li');
    card.classList.add('movie')
    card.innerHTML = `<h3 class="title">${movie}</h3>
    <h4 class="year"></h4>`;

    return card;

}

let movieListt = [];

function loadMovies(arr) {
  let movies = document.querySelector(".movieContainer");
  arr
    .map((element) => {
      createCard(element);
    })
    .forEach((element) => {
      movies.append(element);
    });

  return movies;
}

searchBtn.addEventListener("click", () =>{
  let movie = movieTitle.value;
  getMoviesByTitle(movie)
})
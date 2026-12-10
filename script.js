
api="http://www.omdbapi.com/?apikey=be4aa548&t=avenger"
const searchmovie = document.querySelector("#searchmovie");
const options = document.querySelector("#options");
const hamburger =  document.querySelector("#hamburger");
const movieInput = document.querySelector("#movieInput")
const movieHub = document.querySelector("#movieHub")
searchmovie.addEventListener("submit", (e)=>{
  e.preventDefault();
  let query = movieInput.value.trim();

  if(!query){
    return
  }
  console.log(query);
  searchMovie(query)
})
 
async function searchMovie(movieName){
let response = await fetch(`http://www.omdbapi.com/?apikey=be4aa548&s=${encodeURIComponent(movieName)}`)
let data = await response.json()
console.log(data);
if(data.Response ==="True"){
  displayMovie(data.Search)
}
else{
  movieHub.innerHTML="<p> Movie Not Found </p>"
  console.log("Movie Not Found");
}

}

function displayMovie(movies){

 

  
  movies.forEach((movie)=>{
    
    const div = document.createElement("div");

    div.dataset.imdbID = movie.imdbID

    div.setAttribute("class", "movie-card")

     div.innerHTML=  `<div>
      <div>
        <img src="${movie.Poster}" alt="">
      </div>
      <div>
        <p>${movie.Title}</p>
        <p>${movie.Year}</p>
      </div>

`
    movieHub.append(div);
  })

 
}

movieHub.addEventListener("click",(e)=>{
  e.stopPropagation();
  const movieCard = e.target.closest(".movie-card")
  const imdbID = movieCard.dataset.imdbID
  console.log(imdbID);
  location.href =`movie-details.html?id=${imdbID}`
})

hamburger.addEventListener("click",(e)=>{
  e.stopPropagation();
  options.classList.toggle("hidden");
})
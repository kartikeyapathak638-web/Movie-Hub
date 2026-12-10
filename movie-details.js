const params = new URLSearchParams(location.search)
const movieDetail = document.querySelector("#movie-detail")
const imdbID = params.get("id")

if(imdbID){
searchMovie(imdbID.trim())

}

console.log(imdbID);

async function searchMovie(imdbID){
let response = await fetch(`http://www.omdbapi.com/?apikey=be4aa548&i=${imdbID}&plot=full`)
let data = await response.json()
console.log(data);
if(data.Response ==="True"){
  displayMovie(data)
  console.log(data);
}
else{
  
  console.log("Movie Not Found");
}

}

function displayMovie(data){

 movieDetail.innerHTML= `<div>
  <img src="${data.Poster}" alt="" srcset="">
</div>
<div>
  <h2 class="m-4">${data.Title}</h2>
  <section>
    <strong class="bg-white/5 border-2 py-0.5 px-2 rounded-lg border-white/15 ">${data.Year}</strong>
    <strong class="bg-white/5 border-2 py-0.5 px-2 rounded-lg border-white/15 ">${data.Rated}</strong>
    <strong class="bg-white/5 border-2 py-0.5 px-2 rounded-lg border-white/15 ">${data.Runtime}</strong>
    <strong class="bg-white/5 border-2 py-0.5 px-2 rounded-lg border-white/15 ">${data.Genre}</strong>
    <strong class="bg-amber-400/10 border-2 py-0.5 px-2 rounded-lg border-amber-400/40 ">IMDB: ${data.imdbRating}/10</strong>
  </section>
  <div>
    <h3>Plot Overview</h3>
    <p>${data.Plot}</p>
  </div>

  <div>
    <section>
      <h3>Director</h3>
      <p>${data.Director}</p>
    </section>
    <section>
      <h3>Writer</h3>
      <p>${data.Writer}</p>
    </section>

    </div> 
    <div>
      <h3>Actors</h3>
      <p>${data.Actors}</p>
    </div>
     <div>
      
      <section>
      <h3>Language</h3>
      <p>${data.Language}</p>
    </section>


    <section>

      <h3>Country</h3>
      <p>${data.Country}</p>
    </section>
  </div>

  <button><a href="https://www.imdb.com/title/${data.imdbID}" target="_blank">View On Imdb</a></button>
        
  </div>`

}

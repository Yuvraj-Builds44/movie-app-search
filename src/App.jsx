import { useState } from "react";
import "./App.css"

function App() {
  const [search, setSearch] = useState("");
  const [result,setResult] = useState(null);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);

  async function searchMovie(e){
    e.preventDefault();
    let apikey = "10ba585f¸";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;
    try{
      setLoading(true);
      const res = await fetch(url);
      if(!res.ok) throw new Error("Movie not found");
      const data =await res.json();
      setResult(data);
    }
    catch(err){

      setError(err.message);
    }
    finally{
      setLoading(false);

    }
  }


  return (<>
    <div className="container">
      <h1>Movie search App</h1>
      <form onSubmit={searchMovie}>
        <input type="search" value={search}
          onChange={(e) => setSearch(e.target.value)} />{" "}
        <button>Search</button>
      </form>

      {error && <span>{Error}</span>}
      {loading && <span>Loading...</span>}
      <div className="movie-List">
        {result && (
          result.Search.map((val)=>(
            <div className="movie">
              <img src={val.Poster} alt="image" />
              <h2>{val.Title}</h2>
              
            </div>
          ))
        )}
      </div>
      
    </div>
  </>)
}
export default App;



// git command :
//                 1. git version
//                 2. git init
//                 3. git status
//                 4. git config --global user.email"Yuvrajsingh765193@gmail.com"
//                 5. git config --global user.name"Yuvraj-Builds44"
//                 6. git add == for staging area
//                 7. git commit 
//                 8. git repo 
//                 9. git push

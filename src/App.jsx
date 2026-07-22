import { useState, useRef,useEffect } from "react";

import MovieDisplay from "./components/MovieDisplay";
import Form from "./components/Form";

const API_KEY = "267e2045";

export default function App() {
  const [movie, setMovie] = useState(null);

    useEffect(() => {
      getMovie("Clueless");
    }, []);



  async function getMovie(searchTerm) {
   try {
     const response = await fetch(
       `http://www.omdbapi.com/?apikey=${API_KEY}&t=${searchTerm}`,
     );
     const data = await response.json();
     setMovie(data);
   } catch (e) {
     console.error(e);
   }
  };

  return (
    <div>
      <Form moviesearch={getMovie}></Form>
      <MovieDisplay movie={movie}></MovieDisplay>
    </div>
  );
}
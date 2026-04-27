import React, { useEffect, useState } from "react";
import './App.css';
import Header from './Components/header';
import SearchResults from "./Components/results ";
import Library from "./Components/library";



const App = () => {

  const [searchResults, setSearchResults] = useState([
    {title: "Imagine", artist: "John Lennon"},
    {title: "As it Was", artist: "Harry Styless" },
    {title: "Congratulations", artist:"Mac Miller"}
  ]);

  const [library, setLibrary] = useState([]);

  const addToLibrary = (song) => {
    setLibrary((prevLibrary) => [...prevLibrary,song])
  }


  useEffect(() => {
    console.log("La Biblioteca esta fiuncionando correctamente", library);
  }, [library]);





  return (
    <div className="App">
      <Header appName= "Songs App"></Header>
      <SearchResults songs={searchResults} onAdd={addToLibrary}></SearchResults>
      <Library songs={library}></Library>
    </div>
  );
};

export default App;

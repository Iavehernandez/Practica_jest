import React, {Component} from "react";
import './App.css';
import Header from './Components/header';
import Songs from './Components/songs';

class App extends Component {

  componentDidMount(){
    console.log("La app se ha cargado completamente");
  }

  render  (){
  return (
    <div className="App">
      <Header appName= "Songs App"></Header>
      <Songs number="1" imagen="/download.jpeg" artist="Bad Bunny" nameSong="Un verano sin ti"></Songs>
      <Songs number="2" imagen="/Harry Styles.jpeg" artist="Harry Styles" nameSong="Harry's House"></Songs>
      <Songs number="3" imagen="/img3.jpeg" artist="Harry Styles" nameSong="Aperture"></Songs>
    </div>
  );
  }
}

export default App;

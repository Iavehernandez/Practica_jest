import React from "react";
import Song from "./songs";
function Library  ({songs})  {
 return (
    <div className="library">
        <h2>Biblioteca</h2>
        {songs.map ((song, index) => (
            <Song key={index} title={song.title} artist={song.artist}/>
        ))}
    </div>
 )
}

export default Library;
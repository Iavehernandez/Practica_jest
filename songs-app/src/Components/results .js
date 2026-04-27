import React from 'react';
import Song from './songs';

const SearchResults = ({songs =[], onAdd}) =>{
    return(
        <div class="search-results">
            <h2>Resultados de Busqueda</h2>
            {songs.map ((song, index) => (
                <Song
                key={index}
                title={song.title}
                artist={song.artist}
                onAdd ={() => onAdd (song)}
                />     
            ))}
        </div>
    )
}

export default SearchResults;
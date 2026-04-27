import React from "react";

const Song = ({title, artist, onAdd}) => {
   
  
        return (
                <div className="cancion">
                        <p>{title} - {artist}</p>
                        {onAdd && <button onClick={onAdd}>Agregar a la Biblioteca</button>}
                </div>
        )
};

export default Song;
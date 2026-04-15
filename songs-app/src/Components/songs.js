import React, {Component} from "react";

class Songs extends Component{
   
    render(){
        return (
            
                <div className="canciones">
                 <p>{this.props.number}</p>
                 <img src={this.props.imagen} />
                 <p>{this.props.nameSong}</p>
                 <p>{this.props.artist}</p>
                </div>
        
        )
    }   
}

export default Songs;
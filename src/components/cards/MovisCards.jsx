import { Component } from "react";
import { movieCards } from "../../data";

export default class MovieCards extends Component{
    constructor(props){
            super(props);
    }
    render(){
        console.log(movieCards);
        
        return <div style={{width:"300px",height:"500px",border:"5px solid black "}}>
            <h1>{this.props.title}</h1>
          <img src={this.props.src} alt={this.props.title} style={{width:"100%"}} />
            <p>{this.props.description}</p>
            <span>{this.props.location}</span>
            <span>{this.props.genre}</span>
            <strong>{this.props.releaseYear}</strong>
            <strong>{this.props.price}</strong>
            <p>Rating <span>{this.props.rating}</span></p>
         
        </div>
    }
}
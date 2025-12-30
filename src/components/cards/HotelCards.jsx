import { Component } from "react";
import { hotelCards } from "../../data";

export default class HotelCards extends Component{
    constructor(props){
            super(props);
    }
    render(){
        console.log(hotelCards);
        
        return <div style={{width:"300px",height:"500px",border:"5px solid black "}} >
            <h1>{this.props.title}</h1>
           <img src={this.props.src} alt={this.props.title} style={{width:"100%"}} />
            <p>{this.props.description}</p>
            <span>📍{this.props.location}</span>
            <strong>₹{this.props.price}</strong>
            <p>Rating <span>{this.props.rating}</span></p>
            <p>amentites{this.props.amenitite.join(",")}</p>
        </div>
    }
}
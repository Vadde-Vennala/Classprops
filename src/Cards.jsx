import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import FoodCards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovisCards";
import ProductCards from "./components/cards/ProductCards";
import { hotelCards,foodCards,movieCards,productCards } from "./data";

export default class Cards extends Component{
    constructor(props)
    {
        super(props)
    }
    render(){
        console.log(hotelCards,foodCards,movieCards);
        return <>
             {/* <div>
                <img src={this.props.imgSrc} alt="{this.props.altName}" style={{width:"100px"}} />
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>
                 <p>{this.name}</p> 
             </div>  */}
                    
             <div style={{display:"flex",flexWrap:"wrap",gap:"5px", border:"15px solid gray" }} >
                {hotelCards.map(hotelCard=> {
                return <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} description={hotelCard.description} price={hotelCard.pricePerNight} rating={hotelCard.rating} amenitite={hotelCard.amenities}/>
             })}
              </div>
             <div style={{display:"flex",flexWrap:"wrap",gap:"5px", border:"15px solid gray" }}>
                {foodCards.map(foodCards=>{
                    return <FoodCards title={foodCards.title} src={foodCards.src} description={foodCards.description} price={foodCards.price} rating={foodCards.rating}/>
                })}
             </div>

              <div style={{display:"flex",flexWrap:"wrap",gap:"5px", border:"15px solid gray" }}>
                {movieCards.map(movieCards=>{
                    return <MovieCards title={movieCards.title} src={movieCards.src} description={movieCards.description} genre={movieCards.genre} releaseYear={movieCards.releaseYear} price={movieCards.price} rating={movieCards.rating}/>
                })}
             </div>
             
              <div style={{display:"flex",flexWrap:"wrap",gap:"5px", border:"15px solid gray" }}>
                {productCards.map(productCards=>{
                    return <ProductCards title={productCards.title} src={productCards.src} description={productCards.description}  brand={productCards.brand} price={productCards.price} rating={productCards.rating}/>
                })}
             </div>

             
              
            
        </>
    
    }
}
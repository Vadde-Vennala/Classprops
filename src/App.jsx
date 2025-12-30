import { Component } from "react";
// import Child from "./child";
import Cards from "./Cards";
// import carddetails from "./data";
import DefaultProps from "./DefaultProps"
export default class App extends Component{
  render(){
    return <>
    {/* <Child ename="geetha" age={21}></Child>
    <Child ename="sri" age={23}></Child>
    <Child ename="ram" age={25}></Child> */}
    {/* <Cards imgSrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png" 
    altName="card-1" title="CompTIA" description="Cloud,Networking,CyberSecurity" > </Cards>
     <Cards imgSrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/aws-thumbnail.png" 
    altName="card-2" title="AWS" description="Cloud,AI,Coding,Networking"> </Cards>
    <Cards imgSrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/pmi-thumbnail.png" 
    altName="card-2" title="PMI" description="Project&Program Managment"> </Cards> */}
    {/* <Child ename="deepa" age={27} present={true} otherdetails={null} skills={["java","python"]} empaddress={{area:"kphb", street:"brandfactory"}} empdata={function() {console.log("hello")}}> */}
       
    {/* </Child> */}
    {/* {carddetails.map(res=>(
      <Cards imgSrc={res.imgSrc} altName={res.altName} title={res.title} description={res.description}/>
    ))} */}
    <Cards/>
    <DefaultProps mobileNo={309494988} userName="Vennala" />
    
    </>
    
  }
}



import { Component } from "react";

export default class Child extends Component{
            constructor(props)
            {
                super(props)
            }
            render(){
                console.log(this.props);
                return (
                    <div>
                        <>
                        <p>my name is {this.props.ename} and my age is {this.props.age} and skills are{this.props.skills[1]} street is{this.props.empaddress.street} {this.props.empdata()}</p> 
                        </>
                    </div>
                )
            }
}
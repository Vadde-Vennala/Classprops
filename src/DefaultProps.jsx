import { Component } from "react";
export default class DefaultProps extends Component{
    constructor(props)
    {
        super(props);
    }
    static defaultProps={
        email:"venni@gmail.com",
        gender:"F"
    }
    render(){
        console.log(this.props);
        return (
            <>
            <div>{this.props.mobileNo}</div>
            <div>{this.props.userName}</div>
            </>
        )
    }
}
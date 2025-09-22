import React, { Component } from 'react'

export class counter extends Component {
  state ={count:0};
        increment =()=>{
          this.setState({count:this.state.count+1});
        };
        reset = ()=>{
          this.setState({count:this.state.count=0});
        };
        decrement =()=>{
          if(this.state.count>0)
            this.setsatate({count:this.state.count-1});
        };
  render() {
    return (
      <div>
        <h1>counter{this.state.counter}</h1>
        <button on click ={this.increment}>increment</button>
        <button on cllick ={this.reset}>reset</button>
        <button on click ={this.decrement}>decrement</button>
      </div>
    )
  }
}

export default counter

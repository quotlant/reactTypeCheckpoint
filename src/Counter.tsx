// src/Counter.tsx

import React, { Component } from "react";

// 1. Define the prop and state types
type CounterProps = {};
type CounterState = {
  count: number;
};

class Counter extends Component<CounterProps, CounterState> {
  // 2. Set up initial state
  state: CounterState = {
    count: 0,
  };

  // 3. Increment handler
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // 4. Render with proper JSX syntax
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;

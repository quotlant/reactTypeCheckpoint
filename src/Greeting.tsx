// src/Greeting.tsx

import React from "react";

// 1. Define the type for props
type GreetingProps = {
  name: string;
};

// 2. Define a functional component with props and return JSX
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;

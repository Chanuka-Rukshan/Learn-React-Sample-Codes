import React from "react";
// import ReactDOM from "react-dom";
import { createRoot } from "react-dom/client";
import StudentCard from "./components/StudentCard";
import { test } from "./components/StudentCard";

console.log(test);

const App = () => {
  return (
    <div>
      <h1>My React App</h1>
      {/* <StudentCard student={{ name: "Amal", age: 20, hometown: "Gampaha" }} />  */}
      <StudentCard name="Amal" age={20} hometown="Gampaha" /> 
      <StudentCard name="Kamal" age={25} hometown="Colombo" />
      <StudentCard name="Chanuka" age={22} hometown="Kalutara" />
    </div>
  );
};

const container = document.getElementById("root");
// const root = ReactDOM.createRoot(container);
const root = createRoot(container);
root.render(React.createElement(App));

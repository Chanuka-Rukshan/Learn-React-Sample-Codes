import React from "react";
// import ReactDOM from "react-dom";
import { createRoot } from "react-dom";

const Student = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h3", {}, props.name),
    React.createElement("h3", {}, props.age),
    React.createElement("h3", {}, props.hometown),
  ]);
};

const StudentCard = (props) => {
  return React.createElement(
    "div",
    { className: "st-card" },
    React.createElement("img", {
      src: "https://cdn.pixabay.com/photo/2019/05/21/22/21/boy-4220282_1280.png",
      alt: "Student Image",
      className: "student-image",
    }),
    React.createElement(
      Student,
      {
        ...props,
      },
      null,
    ),
  );
};

const App = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "My React App"),
    React.createElement(
      StudentCard,
      {
        name: "Amal",
        age: 20,
        hometown: "Gampaha",
      },
      null,
    ),
    React.createElement(
      StudentCard,
      {
        name: "Kamal",
        age: 25,
        hometown: "Colombo",
      },
      null,
    ),
    React.createElement(
      StudentCard,
      {
        name: "Nimal",
        age: 18,
        hometown: "Negombo",
      },
      null,
    ),
    React.createElement(
      StudentCard,
      {
        name: "Chanuka",
        age: 22,
        hometown: "Kalutara",
      },
      null,
    ),
  ]);
};

const container = document.getElementById("root");
// const root = ReactDOM.createRoot(container);
const root = createRoot(container);
root.render(React.createElement(App));

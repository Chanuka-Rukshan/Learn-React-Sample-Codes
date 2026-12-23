import React, { useState } from "react";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const searchChange = (event) => {
    console.log(event.target.value);
    setText(event.target.value);
  };

  return (
    <div>
      <h1>My React App</h1>
      <SearchBar onSearch={searchChange} />
      <div>
        <p id="sample-text">{text}</p>
      </div>
      {/* <StudentCard student={{ name: "Amal", age: 20, hometown: "Gampaha" }} />  */}
      <StudentCard name="Amal" age={20} hometown="Gampaha" />
      <StudentCard name="Kamal" age={25} hometown="Colombo" />
      <StudentCard name="Chanuka" age={22} hometown="Kalutara" />
    </div>
  );
}

export default App;

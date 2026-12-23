import React, { useState } from "react";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const studentList = [
    { name: "Amal", age: 20, hometown: "Gampaha" },
    { name: "Kamal", age: 25, hometown: "Colombo" },
    { name: "Nimal", age: 18, hometown: "Negombo" },
  ];

  const searchedStudents = studentList.filter((student) => {
    return student.name.toLowerCase().includes(text.toLowerCase());
  });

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

      {searchedStudents.map((student, index) => {
        return (
          <StudentCard
            key={index}
            name={student.name}
            age={student.age}
            homeTown={student.hometown}
          />
        );
      })}
    </div>
  );
}

export default App;

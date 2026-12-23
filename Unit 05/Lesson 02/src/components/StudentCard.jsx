import React from "react";
import Student from "./Student";
import PropTypes from "prop-types";

const StudentCard = ({ name, age, hometown }) => {
  return (
    <div className="st-card">
      <img
        src="https://cdn.pixabay.com/photo/2019/05/21/22/21/boy-4220282_1280.png"
        alt={`Student Image of ${name}`}
        className="student-image"
      />
      <Student name={name} age={age} hometown={hometown} />
    </div>
  );
};

StudentCard.PropTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    hometown: PropTypes.string,
}

export const test = 10;

export default StudentCard;

import Student from "./Student";


const StudentCard = ({name,age,hometown}) => {
    return(
        <div className="st-card">
            <img src="https://cdn.pixabay.com/photo/2019/05/21/22/21/boy-4220282_1280.png"
            alt={`Student Image of ${name}`}
            className="student-image"/>
            <Student name={name} age={age} hometown={hometown} />
        </div>
    )
}

export const test = 10;

export default StudentCard;
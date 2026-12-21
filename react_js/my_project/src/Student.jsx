
function Student(props) {
    return(
        <div>
            <p>Name: {props.name} age: {props.age}</p>
        </div>

    )
}
Student.defaultProps = {
    name:"Guest",
    age:20,
}
export default Student;
const Objects = () => {
  const stud = {}; //declaring an emppty object

  const student = {
    //object with properties and values
    id: 1,
    name: "Jasmine",
    course: "Web",
    mark: 10,
  };

  console.log(student.id); //accessing value of the property

  const students = {
    //object with properties and values
    id: [1, 2, 3, 4],
    name: ["John", "Sara", "Ali"],
    course: "Web",
    mark: [10, 20, 15],
  };

  console.log(students.name[0]); //accessing value of the property which has an array value

  const Student = {
    name: {
      first: "Ali",
      last: "Tabook",
    },
    course: "Web",
    mark: 30,
  };

  console.log(Student.name.first); //accessing value of the property which has an array value
  // Array of objects
  const listOfStudents = [
    {
      name: "john",
      age: 12,
      gender: "male",
    },
    {
      name: "jane",
      age: 15,
      gender: "female",
    },
    {
      name: "julie",
      age: 20,
      gender: "female",
    },
  ];

  console.log(listOfStudents[0]); //First element in the array
  console.log(listOfStudents[1].age); //Age of the second element in the array

  //Accessing array of objects using map() method
  listOfStudents.map((student) => console.log(student));
  return <></>;
};

export default Objects;

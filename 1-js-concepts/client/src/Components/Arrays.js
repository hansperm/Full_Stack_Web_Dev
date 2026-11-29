const Arrays = () => {
  const fruits = [];
  //Adding to the array
  fruits.push("banana", "apple", "peach");
  console.log(fruits.length); // 3

  //Using filter
  const price = [20, 100, 50];

  const result = price.filter((price) => price > 10);
  console.log(result);

  //Using unshift
  const array1 = [1, 2, 3];

  console.log(array1.unshift(4, 5));

  console.log(array1);

  const stud = {}; //declaring an empty object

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

  console.log(listOfStudents[1]["name"]);

  console.log(listOfStudents[0]); //First element in the array
  console.log(listOfStudents[1].age); //Age of the second element in the array

  //Accessing array of objects using map() method
  listOfStudents.map((student) => console.log(student));

  return (
    <div>
      <h1>Arrays</h1>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

export default Arrays;

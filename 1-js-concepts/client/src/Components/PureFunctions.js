const PureFunctions = () => {
  const array = [1, 2, 3];
  //Not pure function
  //It has side effects,  it changes the value of the global array variable
  const addElement2 = (a, element) => {
    a.push(element);
  };
  addElement2(array, 10);
  console.log("Original array " + array);

  //converting to pure function
  const addElement3 = (a, element) => {
    const newArray = [...a, element]; //using the spread operator, means get all the current value of the array and add the new element
    return newArray;
  };

  const newArr = addElement3(array, 15);
  console.log("Original array " + array);
  console.log("New array " + newArr);

  return (
    <div>
      <PureFunctions />
    </div>
  );
};

export default PureFunctions;

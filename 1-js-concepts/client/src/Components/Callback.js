const Callback = () => {
  //Call back function
  const isPassed = (mark) => {
    if (mark >= 67) return true;
    else return false;
  };

  let printMsg = (evenFunc, mark) => {
    const isMarkPassed = evenFunc(mark);
    console.log(`The mark ${mark} is passed: ${isMarkPassed}.`);
  };

  // isPassed as the callback function
  printMsg(isPassed, 80);
  // Prints: The number 4 is an even number: True
  return (
    <div>
      <h1>CallBack</h1>
    </div>
  );
};

export default Callback;

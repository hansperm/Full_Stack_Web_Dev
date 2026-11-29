import { createSlice } from "@reduxjs/toolkit";
import { UsersData } from "../ExampleData";

//const initialState = { value: [] }; //list of user is an object with empty array as initial value
const initialState = { value: UsersData }; //Assign the data from the exampleData
console.log(initialState);
export const userSlice = createSlice({
  name: "users", //name of the state
  initialState, // initial value of the state
  reducers: {},
});

export default userSlice.reducer;

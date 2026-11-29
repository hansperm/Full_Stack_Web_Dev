import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { userSchemaValidation } from "../Validations/UserValidation";

import {
  Form,
  FormGroup,
  Input,
  Label,
  Button,
  Container,
  Row,
  Col,
} from "reactstrap";

import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../Features/UserSlice";

const Register = () => {
  const userList = useSelector((state) => state.users.value);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");

  const dispatch = useDispatch(); //every time we want to call an action, make an action happen
  const navigate = useNavigate(); //declares a constant variable named navigate and assigns it the value returned by the useNavigate() hook.
  //For form validation using react-hook-form
  const {
    register,
    handleSubmit: submitForm, //submitForm will be called when the form is submitted
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaValidation), //Associate your Yup validation schema using the resolver
  });

  const handleSubmit = (data) => {
    const userData = {
      name: data.name,
      email: data.email,
      password: data.password,
    };
    dispatch(registerUser(userData));
    navigate("/");
    console.log(data);
  };

  return (
    <Container fluid>
      <Row className="formrow">
        <Col className="columndiv1" lg="6">
          <form className="div-form">
            <div className="appTitle"></div>
            <section className="form">
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Enter your name..."
                  //register this input to the react-hook
                  {...register("name", {
                    value: name,
                    onChange: (e) => setname(e.target.value),
                  })}
                />
              </div>
              <p className="error">{errors.name?.message}</p>
              <div className="form-group">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email..."
                  value={email}
                  {...register("email", {
                    value: email,
                    onChange: (e) => setemail(e.target.value),
                  })}
                />
              </div>
              <p className="error">{errors.email?.message}</p>
              <div className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Enter your password..."
                  value={password}
                  //register this input to the react-hook
                  {...register("password", {
                    value: password,
                    onChange: (e) => setpassword(e.target.value),
                  })}
                />
              </div>
              <p className="error">{errors.password?.message}</p>
              <div className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="confirmPassword"
                  placeholder="Confirm your password..."
                  //register this input to the react-hook
                  {...register("confirmPassword", {
                    value: confirmPassword,
                    onChange: (e) => setconfirmPassword(e.target.value),
                  })}
                />
              </div>
              <p className="error">{errors.confirmPassword?.message}</p>
              <Button
                color="primary"
                className="button"
                onClick={submitForm(handleSubmit)} //Validate first the form data by invoking submitForm, if all is good execute handleSubmit
              >
                Register
              </Button>
            </section>
          </form>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;

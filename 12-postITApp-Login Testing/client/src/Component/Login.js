import {
  Container,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Row,
  Col,
} from "reactstrap";
import Logo from "../Images/logo-t.png";
import { LoginValid } from "../Validations/LoginValidation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, validate } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  //two state variable because form has two  fields
  let [email, setEmail] = useState("");
  let [pass, setPass] = useState("");

  const dispatch = useDispatch();
  const user = null;//useSelector((state) => state.users.user);
  const isSuccess = false;//useSelector((state) => state.users.isSuccess);
  const isError = false;//useSelector((state) => state.users.isError);
  const navigate = useNavigate();
  //object
  const {
    register,
    handleSubmit: submitForm,
    formState: { errors },
  } = useForm({ resolver: yupResolver(LoginValid) });

  useEffect(() => {
    if (user && isSuccess) {
      navigate("/home");
    }
    if (isError) {
      alert("Invalid User..");
      navigate("/");
    }
  }, [user, isSuccess, isError]);

  const handleSubmit = (formData) => {
    const data = {
      //sending the data
      email: email, //from the state variable
      pass: pass,
    };
    dispatch(login(data));
  };

  return (
    <Container fluid>
      <Row className="form-row">
        <Col md="6" className="column">
          <form className="div-form">
            <div style={{ textAlign: "center" }}>
              <img src={Logo} />
            </div>

            <FormGroup>
              <Label for="email" className="smalltext">
                Email
              </Label>
              <input
                className="form-control"
                id="email"
                name="email"
                placeholder="Email Address"
                type="email"
                {...register("email", {
                  value: { email },
                  onChange: (e) => setEmail(e.target.value),
                })}
              />
              <p className="error">{errors.email?.message}</p>
            </FormGroup>

            <FormGroup>
              <Label for="password" className="smalltext">
                Password
              </Label>
              <input
                className="form-control"
                id="password"
                name="password"
                placeholder="Enter Password"
                type="password"
                {...register("password", {
                  value: { pass },
                  onChange: (e) => setPass(e.target.value),
                })}
              />
              <p className="error">{errors.password?.message}</p>
            </FormGroup>

            <FormGroup check>
              <Input type="checkbox" className="smalltext" />
              <Label check className="smalltext">
                Remember Me
              </Label>
            </FormGroup>

            <FormGroup>
              <Label className="smalltext">Forget Password</Label>
            </FormGroup>

            <FormGroup>
              <Button
                className="button"
                color="primary"
                onClick={submitForm(handleSubmit)}
              >
                Submit
              </Button>
            </FormGroup>

            <FormGroup>
              <Label className="smalltext">
                No Account?
                <Link to="/register">Sign Up </Link>now.
              </Label>
            </FormGroup>
          </form>
        </Col>
      </Row>
    </Container>
  );
}
export default Login;

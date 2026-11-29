import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Home from "./Components/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "reactstrap"; //import the Reactstrap Components
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Profile from "./Components/Profile";
import Register from "./Components/Register";
import UpdateUser from "./Components/UpdateUser";

const App = () => {
  return (
    <Container fluid>
      <div>
        <Router>
          <Row>
            <Header />
          </Row>
          <Row className="main">
            <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route path="/login" element={<Login />}></Route>
              <Route path="/profile" element={<Profile />}></Route>
              <Route path="/register" element={<Register />}></Route>
              <Route
                path="/update/:user_email/:user_name/:user_password"
                element={<UpdateUser />}
              ></Route>
            </Routes>
          </Row>
          <Row>
            <Footer />
          </Row>
        </Router>
      </div>
    </Container>
  );
};

export default App;

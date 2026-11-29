import logo from "./logo.svg";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row } from "reactstrap";
import Header from "./Component/Header";
import Footer from "./Component/Footer";
import Login from "./Component/Login";
import Register from "./Component/Register";
import { Provider } from "react-redux";
import { store } from "./store";

import Home from "./Component/Home";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Provider store={store}>
      <>
        <Container fluid>
          <BrowserRouter>
            <Row>
              <Header />
            </Row>
            <Row className="main">
              <Routes>
                <Route path="/" element={<Login />}></Route>
                <Route path="/home" element={<Home />}></Route>
                <Route path="/register" element={<Register />}></Route>
              </Routes>
            </Row>
            <Row>
              <Footer />
            </Row>
          </BrowserRouter>
        </Container>
      </>
    </Provider>
  );
}

export default App;

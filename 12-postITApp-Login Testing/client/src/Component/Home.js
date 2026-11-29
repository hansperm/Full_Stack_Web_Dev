import { useSelector } from "react-redux";
import { User } from "./User";
import { SharePost } from "./SharePost";
import { Posts } from "./Posts";
import { Container, Row, Col } from "reactstrap";

const Home = () => {
  const user = useSelector((state) => state.users.user);
  return (
    <div>
      <Row>
        <Col md="3">
          <User />
        </Col>
        <Col md="9">
          <SharePost />
        </Col>
      </Row>
      <Row>
        <Col md="3"></Col>
        <Col md="9">
          <Posts />
        </Col>
      </Row>
    </div>
  );
};
export default Home;

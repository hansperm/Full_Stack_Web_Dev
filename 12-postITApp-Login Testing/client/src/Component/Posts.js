import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaUser, FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import moment from "moment";
import {
  deletePost,
  getPosts,
  likePost,
  updatePost,
} from "../Features/postSlice";

import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input, Card, CardHeader, CardBody, CardTitle,CardText,CardFooter,Row, Col
} from "reactstrap";

export const Posts = () => {
  const posts = useSelector((state) => state.posts.posts);
  const email = useSelector((state) => state.users.user.email);
  const userId = useSelector((state) => state.users.user._id);

  const [modal, setModal] = useState(false);
  const [postMsg, setpostMsg] = useState("");
  const [postId, setpostId] = useState();


  const navigate = useNavigate();
  const dispatch = useDispatch();

  const toggle = (msg, id) => {
    setModal(!modal);
    setpostMsg(msg);
    setpostId(id);
  };

  useEffect(() => {
    console.log("getpost");
    dispatch(getPosts());
    navigate("/home");
  }, []);

  const handleDelete = (postId) => {
    dispatch(deletePost(postId));
    navigate("/home");
  };

  const handleUpdate = async () => {
    const postData = {
      id: postId,
      postMsg: postMsg,
      email: email,
    };
    dispatch(updatePost(postData));
    dispatch(getPosts());
    navigate("/home");
  };
  
  return (
    <div className="postsContainer">
      {/*<table className="table table-striped">
        <tbody>
          {posts.map((post) => (
            <tr>
              <td className="col-user-post">
                {post.user && post.user.length > 0 &&
                  post.user.map((us) => (
                    
                      <p className="postByName">{us.name}</p>
                    
                  ))}

                <br />
              </td>
              <td>
                <span className="postDate small">
                  {moment(post.createdAt).fromNow()}
                  {email === post.email ? (
                    <>
                      <a
                        href="#"
                       
                      >
                        <FaPencilAlt  onClick={() => toggle(post.postMsg, post._id)}/>
                      </a>
                      <a href="#">
                        <FaTrashAlt onClick={() => handleDelete(post._id)}/>
                      </a>
                    </>
                  ) : null}
                </span>
                <div className="postMsg">{post.postMsg}</div>
                <div>
                  <a
                    href="#"
                    
                    className="likes"
                  >
                    Likes
                  </a>
                  {post.likes.count}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      */}

      {posts.map((post) => (
        <Card
            className="my-2"
            style={{
              width: "50rem",
            }}
          >
          <CardHeader>
            <Row>
              <Col md='8'>
                <img src={post.user[0].pic} style={{borderRadius:'50%', width:'30px', height:'30px'}}/>
                {post.user[0].name}
              </Col>
              <Col>
                <span>{moment(post.createdAt).fromNow()}</span>
              </Col>
            </Row>  
          </CardHeader>
          <CardBody>
            <CardTitle tag="h5">Special Title Treatment</CardTitle>
            <CardText>
              {post.postMsg}
            </CardText>
            <Button>Go somewhere</Button>
          </CardBody>
          <CardFooter>Footer</CardFooter>
        </Card>
      ))}

      <Modal isOpen={modal} toggle={toggle} centered>
        <ModalHeader toggle={toggle}>PostIT</ModalHeader>
        <ModalBody>
          <Input
            id="share"
            name="share"
            type="textarea"
            className="inputPost form-control"
            value={postMsg}
            onChange={(e) => {
              setpostMsg(e.target.value);
            }}
          />
        </ModalBody>
        <ModalFooter>
          <Button
            color="primary"
            onClick={() => {
              handleUpdate();
              toggle();
            }}
          >
            Update Post
          </Button>
        </ModalFooter>
      </Modal>
    </div> /* End of posts */
  );
}

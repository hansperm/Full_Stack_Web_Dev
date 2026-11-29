import { Container, Form, FormGroup, Label, Input, Button, Row, Col} from "reactstrap";
import Logo from "../Images/logo-t.png";
import library from "../Images/library.png";
import {LoginValid} from '../Validations/LoginValidation';
import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';

function Registration(){
    const { 
        register,
        handleSubmit: submitForm,
        formState:{errors},
    }=useForm({resolver: yupResolver(LoginValid)});

    const handleSubmit=(formData)=>{
        console.log(formData);
    }

    return(
        <Container fluid>
            <Row className="form-row">
                <Col md="6" className="column">
                    <form className="div-form">

                        <div style={{textAlign:"center"}}>
                            <img src={Logo}/>
                        </div>

                        <FormGroup>
                            <input 
                                id="Email" 
                                name="email" 
                                placeholder="Enter your name..." 
                                type="email"
                                {
                                    ...register('email')
                                }
                            />
                            <p className="error">{errors.email?.message}</p>
                        </FormGroup>

                        <FormGroup>
                            <input
                                id="Password"
                                name="password"
                                placeholder="Enter your password..."
                                type="password"
                                {
                                    ...register('password')
                                }
                            />
                            <p className="error">{errors.password?.message}</p>
                        </FormGroup>

                        <FormGroup>
                            <input
                                id="Password"
                                name="password"
                                placeholder="Confirom your password..."
                                type="password"
                                {
                                    ...register('password')
                                }/>
                            <p className="error">{errors.password?.message}</p>
                        </FormGroup>

                        <FormGroup>
                            <Button className="button" color="primary" onClick={submitForm(handleSubmit)}>Submit</Button>
                        </FormGroup>
                    </form>
                </Col>

                <Col> 
                    <img src={library}/>
                </Col>
            </Row> 
        </Container>
    );
}
export default Registration;
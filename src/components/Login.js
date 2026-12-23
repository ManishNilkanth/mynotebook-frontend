import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
export default function Login() {
    const [content, setContent] = useState({
        email: "",
        password: ""
    });
    const navigate = useNavigate();
    const HOST_URL = "http://localhost:5000/api/auth/login";

    const handleOnChange = (event) => {

        setContent({...content, [event.target.name]: event.target.value});
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await  fetch(HOST_URL,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(content)
            });

            if(!response.ok)
            {
                alert("login failed");
                throw new Error(response.message || "login failed");
            }

            const jsonData = await response.json();

            if(jsonData.success)
            {
                localStorage.setItem("token",jsonData.token);
                navigate("/");
            }
        } 
        catch (error) {
            console.error(error.message);
        }
    }
    return (
        <div className='container'>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control name='email' value={content.email} onChange={handleOnChange} type="email" placeholder="Enter email" />
                    <Form.Text className="text-muted">
                        We'll never share your email with anyone else.
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control name='password' value={content.password} onChange={handleOnChange} type="password" placeholder="Password" />
                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </Form>
        </div>
    )
}

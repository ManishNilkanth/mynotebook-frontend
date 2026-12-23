import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
    const [content, setContent] = useState({
        name: "",
        email: "",
        password: ""
    });
    const navigate = useNavigate();

    const HOST_URL = "http://localhost:5000/api/auth/create"

    const handleOnChange = (event) => {
        setContent({ ...content, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch(HOST_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name: content.name, email: content.email, password: content.password })
            });

            if (!response.ok) {
                throw new Error(response.message || "signup failed");
            }

            const jsonData = await response.json();
            setContent({
                name: "",
                email: "",
                password: ""
            });
            if(!jsonData.success)
            {
                alert("sign up faild please try again");   
            }
            else
            {
                localStorage.setItem("token",jsonData.token);
                navigate("/");
            }

        }
        catch (error) {
            console.error(error.message);
        }
    };

    return (
        <div className='container'>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>User Full Name</Form.Label>
                    <Form.Control name='name' value={content.name} onChange={handleOnChange} type="text" placeholder="Full Name" />
                </Form.Group>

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

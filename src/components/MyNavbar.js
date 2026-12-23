
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import { Link, useLocation, useNavigate } from 'react-router-dom';

function MyNavbar() {

    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const token = localStorage.getItem("token");

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>

                <Navbar.Brand as={Link} to="/">
                    Navbar scroll
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbarScroll" />

                <Navbar.Collapse id="navbarScroll">

                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style={{ maxHeight: '100px' }}
                        navbarScroll
                    >
                        <Nav.Link
                            as={Link}
                            className={location.pathname === "/" ? "active" : ""}
                            to="/"
                        >
                            Home
                        </Nav.Link>

                        <Nav.Link
                            as={Link}
                            className={location.pathname === "/about" ? "active" : ""}
                            to="/about"
                        >
                            About
                        </Nav.Link>
                    </Nav>

                    <Form className="d-flex">

                        {!token ? (
                            <>
                                <Button
                                    as={Link}
                                    to="/login"
                                    className="mx-1"
                                    variant="outline-success"
                                >
                                    Login
                                </Button>

                                <Button
                                    as={Link}
                                    to="/signup"
                                    className="mx-1"
                                    variant="outline-success"
                                >
                                    SignUp
                                </Button>
                            </>
                        ) : (
                            <Button
                                onClick={handleLogout}
                                variant="outline-success"
                            >
                                Logout
                            </Button>
                        )}

                    </Form>

                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default MyNavbar;

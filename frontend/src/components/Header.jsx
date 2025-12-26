import React from 'react';
import { Navbar, Container, Nav, Form, FormControl, Button } from 'react-bootstrap';
import { FaUserCircle, FaBell, FaBars } from 'react-icons/fa';

const Header = ({ onToggle }) => {
    return (
        <Navbar bg="light" expand="lg" className="border-bottom px-4 py-3">
            <Container fluid>
                <div className="d-flex align-items-center">
                    <Button variant="outline-secondary" className="d-lg-none me-3" onClick={onToggle}>
                        <FaBars />
                    </Button>
                    {/* Search Bar (Optional visual) */}
                    <Form className="d-flex" style={{ maxWidth: '300px' }}>
                        <FormControl
                            type="search"
                            placeholder="Search"
                            className="me-2 rounded-pill border-0 bg-light"
                            aria-label="Search"
                            style={{ backgroundColor: '#f3f4f6' }}
                        />
                    </Form>
                </div>

                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll" className="justify-content-end">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link href="#notifications" className="me-3">
                            <FaBell size={20} className="text-secondary" />
                        </Nav.Link>
                        <Nav.Link href="#profile" className="d-flex align-items-center">
                            <div className="align-items-center">
                                <FaUserCircle size={30} className="text-primary" />
                            </div>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;

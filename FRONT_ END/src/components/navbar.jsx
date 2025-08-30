import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import ButtonM from 'react-bootstrap/Button';
import { HiShoppingCart } from "react-icons/hi2";
import '../css/navbar.css'

function NavBar() {
  let naigate=useNavigate()

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand><a href="https://imgbb.com/"><img src="https://i.ibb.co/WWTtmBNK/Your-paragraph-text-1-removebg-preview.png" alt="Your-paragraph-text-1-removebg-preview" border="0" /></a></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link as={Link} to='/'>Home</Nav.Link>
            <Nav.Link as={Link} to='/products'>Products</Nav.Link>
            <Nav.Link as={Link} to='/newProducts'>Add Product</Nav.Link>
            <Nav.Link as={Link} to='/signup'>Signup</Nav.Link>
            <Nav.Link as={Link} to='/login'>Login</Nav.Link>
          </Nav>
          
          <Form className="d-flex">
            <ButtonM variant='containe' onClick={()=>naigate( "/whishlist" )} style={{backgroundColor: 'orange',color: 'white',marginRight: '5px'}}><HiShoppingCart/></ButtonM>
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
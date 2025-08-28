import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";
import Home from "./pages/Home";
import IdentityComponent from "./components/IdentityComponent";
import ArrayWrapperComponent from "./components/ArrayWrapperComponent";
import "bootstrap/dist/css/bootstrap.min.css";

const App: React.FC = () => {
  return (
    <Router>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Generics Demo</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/identity">
              Identity
            </Nav.Link>
            <Nav.Link as={Link} to="/array-wrapper">
              Array Wrapper
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/identity" element={<IdentityComponent />} />
          <Route path="/array-wrapper" element={<ArrayWrapperComponent />} />
        </Routes>
      </Container>
    </Router>
  );
};

export default App;

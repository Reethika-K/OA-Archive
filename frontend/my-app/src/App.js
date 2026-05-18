import React from "react";
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import {Navbar, Nav, Container} from "react-bootstrap";
import Upload from "./Upload";
import View from "./View";

function App(){
  return(
    <Router>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Campus OA Archive</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">View Question</Nav.Link>
            <Nav.Link as={Link} to="/upload">Upload Question</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<View/>} />
          <Route path="/upload" element={<Upload/>} />
        </Routes>
      </Container>
    </Router>
  );
}
export default App;
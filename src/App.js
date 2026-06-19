import React from 'react';
import { Navbar, Nav, NavItem, NavLink } from 'reactstrap';
import Sidebar from './Sidebar';
import { FaBars, FaReact } from 'react-icons/fa'; 

function App() {
  return (
    <div className="d-flex">
      <Sidebar />
      
      <div className="flex-grow-1">
        <Navbar color="white" light expand="md" className="border shadow-sm px-4 bg-white mt-4 mx-4 rounded">
          <button className="btn btn-primary">
            <FaBars />
          </button>

          <Nav className="ms-auto" navbar>
            <NavItem><NavLink href="#">page 1</NavLink></NavItem>
            <NavItem><NavLink href="#">page 2</NavLink></NavItem>
            <NavItem><NavLink href="#">page 3</NavLink></NavItem>
            <NavItem><NavLink href="#">page 4</NavLink></NavItem>
          </Nav>
        </Navbar>
        
        <div className="p-4">
          {/* React loqosunu bura yerləşdirdik */}
          <div className="bg-white p-4 shadow-sm border rounded text-center">
            <FaReact size={120} className="text-primary mb-3" />
            <h1>Responsive  Sidebar Template</h1>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

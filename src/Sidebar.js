import React from 'react';
import { Nav, NavItem, NavLink } from 'reactstrap';
import { FaHome, FaInfo, FaFile, FaBriefcase, FaQuestion, FaEnvelope } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div className="bg-primary text-white vh-100 p-3" style={{ width: '250px' }}>
      <h3 className="mb-4">Bootstrap Sidebar</h3>
      <p>Dummy Heading</p>
      <Nav vertical>
        <NavItem><NavLink href="#" className="text-white"><FaHome /> Home</NavLink></NavItem>
        <NavItem><NavLink href="#" className="text-white"><FaInfo /> About</NavLink></NavItem>
        <NavItem><NavLink href="#" className="text-white"><FaFile /> Pages</NavLink></NavItem>
        <NavItem><NavLink href="#" className="text-white"><FaBriefcase /> Portfolio</NavLink></NavItem>
        <NavItem><NavLink href="#" className="text-white"><FaQuestion /> FAQ</NavLink></NavItem>
        <NavItem><NavLink href="#" className="text-white"><FaEnvelope /> Contact</NavLink></NavItem>
      </Nav>
    </div>
  );
};

export default Sidebar;
import React, { useState } from 'react';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  NavbarText,
} from 'reactstrap';
import Logo from "../Images/logo-t.png";
import { FaHome } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";

function Header(){
    //state variable 
    const [isOpen, setIsOpen] = useState(false);
    const toggle = () => setIsOpen(!isOpen);

    return(
          <Navbar className='navigation' light expand="md">
            <img src={Logo} alt="PostIT" className="logo"/>
            <NavbarToggler onClick={toggle} />
            <Collapse isOpen={isOpen} navbar>
              <Nav className="ms-auto" navbar>

                <NavItem>
                  <NavLink className='navs'>
                    <FaHome />
                  </NavLink>
                </NavItem>
                
                <NavItem>
                  <NavLink className='navs'>
                    <FaUserAlt />
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink className='navs'>
                    <FaSignOutAlt />
                  </NavLink>
                </NavItem>

              </Nav>
            </Collapse>
          </Navbar>
    );
}
export default Header;
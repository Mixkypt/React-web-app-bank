import React, { Component } from 'react';
import { MenuItems } from "./MenuItems";
import './Navbar.css';
import { Button } from "../Button";
import { Buttonpage } from '../Buttonpage';

class Navbar extends Component {
  state = { clicked: false }

  handleClick = () => {
    this.setState({ clicked: !this.state.clicked });
  };

  render() {
    return (
      <nav className="NavbarItems">
        <h1 className="navbar-logo">T-T<i className="fa-solid fa-building-columns ml-2"></i></h1>
        <div className="menu-icon" onClick={this.handleClick}>
          <i className={this.state.clicked ? 'fa-solid fa-xmark' : 'fas fa-bars'}></i>
        </div>
        <ul className={this.state.clicked ? 'nav-menu active' : 'nav-menu'}>
          {MenuItems.map((item, index) => {
            return (
              <li key={index}>
                <a className={item.cName} href={item.url}>
                  {item.title}
                </a>
              </li>
            )
          })}
        </ul>
        {/* {button && <Buttonpage buttonStyle='btn--outline'>SIGN UP</Buttonpage>} */}
        {/* <Buttonpage to="./Login">signup</Buttonpage> */}
        {/* <Button><a href='./register' buttonStyle='btn-outline' style={{ textDecoration: "none", color: "#000000" }}>Sign Up</a></Button> */}
        <Button to='./Login' >Sign Up</Button>
      </nav>
    )
  }
}

export default Navbar;

import React from 'react';
import { NavLink } from "react-router-dom";
import './index.scss';

const Menu = () => {
    return (
        <ul className="menu">
            <Menu.Item
                name={"person"}
                link="/"
            >
                About
            </Menu.Item>
            <Menu.Item
                name={"android-list"}
                link="/resume"
            >
                Resume
            </Menu.Item>
            <Menu.Item
                name={'compose'}
                link="/blog"
            >
                Blog
            </Menu.Item>
            <Menu.Item
                name={'at'}
                link="/contact"
            >
                Contact
            </Menu.Item>
        </ul>
    );
};

Menu.Item = ({link = '/', children, name }) =>
    <li>
        <NavLink
            to={link}
            className={({ isActive }) => isActive ? 'active' : ''}
            end={link === '/'}
        >
            <span className={`icon ion-${name}`} aria-hidden="true" />
            {children}
        </NavLink>
    </li>;

export default Menu;

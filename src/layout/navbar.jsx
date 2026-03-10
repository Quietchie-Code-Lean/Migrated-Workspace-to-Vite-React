import './navbar.css'
import reactLogo from '../assets/react.svg';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (

        <nav className="Navbar">

            <div className="Navbar-Container">

                <div className="Vite-React-logos">
                    <a href="https://react.dev" target="_blank">
                        <img src={reactLogo} className="logo-navbar react" alt="React logo" />
                    </a>
                <span className="Navbar-Brand">
                    React Workspace
                </span>
                </div>

                <ul className="Navbar-Links">

                    <li>
                        <NavLink to="/">Home</NavLink>
                    </li>

                    <li>
                        <NavLink to="/PracticeArea">Practice Area</NavLink>
                    </li>

                    <li>
                        <NavLink to="/Playground">Playground</NavLink>
                    </li>

                </ul>

            </div>

        </nav>
    );
};

export default Navbar;
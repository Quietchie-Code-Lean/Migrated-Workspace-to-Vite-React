import './navbar.css'
import reactLogo from '../assets/react.svg'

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
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Practice Area</a></li>
                    <li><a href="#">Playground</a></li>
                </ul>

            </div>

        </nav>
    );
};

export default Navbar;
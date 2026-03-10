/* Components */
import Navbar from "./Navbar.jsx"
import Footer from "./Footer.jsx";

/* Css Styles */
import './layout.css'

/* React-Router-Dom dependencies */
import { Outlet } from "react-router-dom";




const Layout = () => {
    return (
<>
        <div className="layout">
            <Navbar />
            <Outlet />
            <Footer />
        </div>
</>
        
    )
};

export default Layout;
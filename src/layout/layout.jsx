
import Navbar from "./navbar.jsx"
import Footer from "./footer.jsx";
import Header from "./header.jsx";
import './layout.css'




const Layout = ({children}) => {
    return (

        <div className="layout">
            <Navbar />
            <Header />
            <main>{children}</main>
            <Footer />
        </div>
        
    )
};

export default Layout;
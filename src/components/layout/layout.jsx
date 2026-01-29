import Footer from "./footer";
import Header from "./header";
import { Children } from "react";
import './layout.css'




const Layout = ({Children}) => {
    return (

        <div className="layout">
            <Header />
            <main>{Children}</main>
            <Footer />
        </div>
        
    )
};

export default Layout;
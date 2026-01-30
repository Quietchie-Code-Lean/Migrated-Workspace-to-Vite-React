
import viteLogo from '../assets/vite.svg'
import './header.css'

const Header = () => {

    return (

        <header className="main-header">
            <div className="header-content">

                <div className="Vite-React-logos">
                        <a href="https://vite.dev" target="_blank">
                        <img src={viteLogo} className="logo" alt="Vite logo" />
                        </a>
                </div>
                
                <div className="header-text">
                    <h1>Learning React - New Workspace for React Module</h1>
                    <p>Visual practice & notes</p>
                </div>

                <div className="Vite-React-logos">
                        <a href="https://vite.dev" target="_blank">
                        <img src={viteLogo} className="logo" alt="Vite logo" />
                        </a>
                </div>
            </div>
        </header>
    
    )
    
}

    export default Header;

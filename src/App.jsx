
import './App.css'
import Layout from './layout/layout.jsx'
import Home from './pages/home.jsx'

/* import PracticeArea from './practice/practice-area.jsx' */

function App() {

  return (

      <Layout>
        <Home/>
        {/* <PracticeArea /> */}
      </Layout>

      /* 
      
      React Read the syntax up there like this line

      Layout({ children: <Home /> }) 
      
      Layout recieve as a props the component <Home />

      the correct expresion is an Object
        {    key:    Value   } 
        { children: <Home /> }

      */
  
  )
}

export default App

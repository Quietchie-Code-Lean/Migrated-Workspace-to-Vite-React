
import { Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './views/Home.jsx'
import PracticeArea from './views/PracticeArea.jsx'
import Playground from './views/playground.jsx'
import Layout from './layout/layout.jsx'



function App() {

  return (

    <>
    
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="PracticeArea" element={<PracticeArea />} />
        <Route path="Playground" element={<Playground />} />  
      </Route>
    </Routes>
    
    </>



     /*  
     
     Old code working over refactors on top.
     
     <Layout>
        <Home/>
        <PracticeArea />
      </Layout>

      

      React Read the syntax up there like this line

      Layout({ children: <Home /> }) 
      
      Layout recieve as a props the component <Home />

      the correct expresion is an Object
        {    key:    Value   } 
        { children: <Home /> }
 */
     
  
  );
};

export default App;

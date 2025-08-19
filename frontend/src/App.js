import logo from './logo.svg';
import './App.css';
import {Header, Footer} from './components/index.js'
import {Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import AllProducts from './pages/All-products.jsx';
import { Outlet } from 'react-router-dom';


function App() {

 

  return (

    
    <div className='bg-[#ffffff] min-h-full'>

       <div>

          <Header />

          <main>

            <Outlet />

          </main>
          
          <Footer />

        </div>

    </div>
    
  );
}

export default App;

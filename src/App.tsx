import React from 'react';
import logo from './logo.svg';
import {BrowserRouter,Route,Routes,NavLink} from 'react-router-dom'
import './App.css';
import { ShowUser } from './pages/ShowUser';
import { SeeUser } from './pages/SeeUser';
import { SeePhoto } from './pages/SeePhotos';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <ul>
        <li><NavLink to={'/'}>Show User</NavLink></li>
      </ul>
      <Routes>
        <Route path='/' element={<ShowUser/>}/>
        <Route path='/seeuser/:id' element={<SeeUser/>}/>
        <Route path='/seephoto/:id' element={<SeePhoto/>}/>
      </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;

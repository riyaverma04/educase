
import './App.css'
import { Routes, Route } from "react-router-dom";
import Home from './components/Home';
import CreateAccount from './components/CreateAccount';
import Login from './components/Login';
import LoggedUser from './components/LoggedUser';


function App() {

  
  

  return(

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<CreateAccount />} />
      <Route path="/login" element={<Login />} />
      <Route path="/user" element={<LoggedUser />} />
    </Routes>
   

  )
}

export default App

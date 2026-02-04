import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing_page from "./Componants/Landing_page";
import Login1 from "./Componants/Login1";
import Login2 from "./Componants/Login2";
import Dashbord from "./Componants/Dashbord";
import Register_property from "./Componants/Register_property";
import Register_property2 from "./Componants/Register_property2";
import Register_property3 from "./Componants/Register_property3";
import Register_property4 from "./Componants/Register_property4";
import Register_property5 from "./Componants/Register_property5";
import Application from "./Componants/Application";
import Verify_Certificate from "./Componants/Verify_Certificate";
import Verify_Certificate2 from "./Componants/Verify_Certificate2";
import Verify_Certificate3 from "./Componants/Verify_Certificate3";
import Reports from "./Componants/Reports";
import Property_map from "./Componants/Property_map";
import Faqs from "./Componants/Faqs";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing_page />} />
        <Route path="/login1" element={<Login1 />} />
        <Route path="/login2" element={<Login2 />} />
        <Route path="/dashbord" element={<Dashbord />} />
        <Route path="/dashbord/:userFname" element={<Dashbord />} />
        <Route path="/dashbord/:userFname/:userLname" element={<Dashbord />} />
        <Route path="/register_property" element={<Register_property/>} />
        <Route path="/register_property2" element={<Register_property2/>} />
        <Route path="/register_property3" element={<Register_property3/>} />
        <Route path="/register_property4" element={<Register_property4/>} />
        <Route path="/register_property5" element={<Register_property5/>} />
        <Route path="/application" element={<Application/>} />
        <Route path="/verify_Certificate" element={<Verify_Certificate/>} />
        <Route path="/verify_Certificate2" element={<Verify_Certificate2/>} />
        <Route path="/verify_Certificate3" element={<Verify_Certificate3/>} />
        <Route path="/reports" element={<Reports/>} />
        <Route path="/property_map" element={<Property_map/>} />
        <Route path="/faqs" element={<Faqs/>} />


      </Routes>
      
    </Router>
  );
}

export default App;



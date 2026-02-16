import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Componants/LandingPage";
import Login1 from "./Componants/Login1";
import Login2 from "./Componants/Login2";
import Dashbord from "./Componants/Dashbord";
import RegisterProperty from "./Componants/RegisterProperty";
import RegisterProperty2 from "./Componants/RegisterProperty2";
import RegisterProperty3 from "./Componants/RegisterProperty3";
import RegisterProperty4 from "./Componants/RegisterProperty4";
import RegisterProperty5 from "./Componants/RegisterProperty5";
import Application from "./Componants/Application";
import VerifyCertificate from "./Componants/VerifyCertificate";
import VerifyCertificate2 from "./Componants/VerifyCertificate2";
import VerifyCertificate3 from "./Componants/VerifyCertificate3";
import Reports from "./Componants/Reports";
import PropertyMap from "./Componants/PropertyMap";
import Faqs from "./Componants/Faqs";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login1" element={<Login1 />} />
        <Route path="/login2" element={<Login2 />} />
        <Route path="/dashbord" element={<Dashbord />} />
        <Route path="/dashbord/:userFname" element={<Dashbord />} />
        <Route path="/dashbord/:userFname/:userLname" element={<Dashbord />} />
        <Route path="/register_property" element={<RegisterProperty/>} />
        <Route path="/register_property2" element={<RegisterProperty2/>} />
        <Route path="/register_property3" element={<RegisterProperty3/>} />
        <Route path="/register_property4" element={<RegisterProperty4/>} />
        <Route path="/register_property5" element={<RegisterProperty5/>} />
        <Route path="/application" element={<Application/>} />
        <Route path="/verify_Certificate" element={<VerifyCertificate/>} />
        <Route path="/verify_Certificate2" element={<VerifyCertificate2/>} />
        <Route path="/verify_Certificate3" element={<VerifyCertificate3/>} />
        <Route path="/reports" element={<Reports/>} />
        <Route path="/property_map" element={<PropertyMap/>} />
        <Route path="/faqs" element={<Faqs/>} />


      </Routes>
      
    </Router>
  );
}

export default App;



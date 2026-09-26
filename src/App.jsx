import { Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import CadastroManual from "./pages/CadastroManual";

function App() {
  return (
    <Routes>
        <Route path="/" element=
{<SplashScreen/>} />
        <Route path="/onboarding" element=
{<Onboarding/>} />
        <Route path="/dashboard" element=
{<Dashboard/>} />
        <Route path="/cadastro" element= 
{<CadastroManual/>} />
    </Routes>
              
  );
}

export default App;
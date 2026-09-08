import { Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
        <Route path="/" element=
{<SplashScreen/>} />
        <Route path="/onboarding" element=
{<Onboarding/>} />
        <Route path="/dashboard" element=
{<Dashboard/>} />
    </Routes>
    
  );
}

export default App;
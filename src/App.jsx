import { Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import Onboarding from "./pages/Onboarding";

function App() {
  return (
    <Routes>
        <Route path="/" element=
{<SplashScreen/>} />
        <Route path="/onboarding" element=
        {<Onboarding/>} />
    </Routes>
    
  );
}

export default App;
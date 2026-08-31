import { useNavigate } from 'react-router-dom'
import './SplashScreen.css'

function SplashScreen() {
    const slogan = "Controle de validade com inteligência"
    const navigate = useNavigate()
    return ( 
        <div className="splash">
        <h1>Validê</h1>    
        <p>{slogan}</p>
        <button className="splash-button"
    onClick={() => navigate('/Onboarding')}>
        Continuar
    </button>       
         </div>
          )
          
}

export default SplashScreen
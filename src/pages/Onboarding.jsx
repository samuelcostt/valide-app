import './Onboarding.css'
import {useNavigate} from 'react-router-dom'

function Onboarding(){
    const navigate = useNavigate()
    const slogan = "Cadastre produtos, acompanhe prazos de validade e receba receitas inteligentes."
    return(
        <div className="Onboarding">
            <h1>Menos desperdício, mais economia e praticidade no seu dia.</h1>
            <p>{slogan} </p>
          <button onClick={() => navigate('/dashboard')}>
            Começar
            </button>  
        

        </div>
    )
}

export default Onboarding
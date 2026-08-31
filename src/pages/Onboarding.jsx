import './Onboarding.css'

function Onboarding(){
    const slogan = "Cadastre produtos, acompanhe prazos de validade e receba receitas inteligentes."
    return(
        <div className="Onboarding">
            <h1>Menos desperdício, mais economia e praticidade no seu dia.</h1>
            <p>{slogan} </p>
        </div>
    )
}

export default Onboarding
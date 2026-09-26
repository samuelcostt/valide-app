import ProductCard from '../components/ProductCard'
import produtos from '../data/produtos'
import './Dashboard.css'
import {useNavigate} from 'react-router-dom'

function Dashboard() {
    const navigate = useNavigate()
    const total = produtos.length
    const vencidos = produtos.filter((produto) => produto.diasRestantes < 0).length
    const proximosAVencer = produtos.filter((produto) => produto.diasRestantes >= 0).length
    return (
        <div className="dashboard">
            <h2>Olá, Marina!👋</h2>
            <button onClick={() => navigate('/cadastro')}>+Cadastrar produto</button>
            <div className="stats">
                <div className="stat-card">
                    <p>Próximos a vencer</p>
                    <strong>{proximosAVencer}</strong>
                </div>
                <div className="stat-card">
                    <p>Vencidos</p>
                    <strong>{vencidos}</strong>
                </div>
                <div className="stat-card">
                    <p>Total de produtos</p>
                    <strong>{total}</strong>
                </div>
            </div>
            <div className="product-list">
                {produtos.map((produto) =>(
                    <ProductCard
                        key={produto.id}
                        nome={produto.nome}
                        validade={produto.validade}
                        diasRestantes={produto.diasRestantes}/>
                ))}
            </div>
        </div>
    )
}

export default Dashboard 
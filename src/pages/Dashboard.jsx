import ProductCard from '../components/ProductCard'
import produtos from '../data/produtos'

function Dashboard() {
    return (
        <div className="dashboard">
            <h2>Olá, Marina!👋</h2>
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
import './ProductCard.css'

function ProductCard({ nome, validade, diasRestantes }) {
    return (
       <div className="product-card">
          <h3>{nome}</h3>
          <p>Vence em {diasRestantes} dias</p>
          <p>{validade}</p>

       </div> 
    )
}

export default ProductCard
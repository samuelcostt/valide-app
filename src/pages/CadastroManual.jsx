import { useState } from "react"
import './CadastroManual.css'

function CadastroManual() {
    const [nome, setNome] = useState('')
    const [validade, setValidade] = useState('')
    const [categoria, setCategoria] = useState('')
    const [marca, setMarca] = useState('')

        return (
        <div className="cadastro-manual">
            <input value={nome} onChange={(e) =>
                setNome(e.target.value)}
                placeholder="Ex.: Leite Integral"/>
           <input
             type="date"
             value={validade}
             onChange={(e) => setValidade(e.target.value)}/>

            <select value={categoria} onChange={(e) => 
            setCategoria(e.target.value)}>
                <option value="">Selecione a categoria</option>
                <option value="Laticinios">Laticínios</option>
                <option value="carnes">Carnes</option>
                <option value="frutas-verduras">Frutas e 
            verduras</option>
                <option value="graos">Grãos</option>
                <option value="outros">Outros</option> 
                </select>

            <input
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              placeholder="Marca (opcional)"/>
            <button onClick={() => {console.log({nome, validade, categoria, marca
            })
            }}>Salvar</button>
            
        </div>
    )
}
    export default CadastroManual 
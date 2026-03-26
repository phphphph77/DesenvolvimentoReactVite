function Card({ imagem, titulo, descricao }) {
    return (
      <div className="card">
        <img src={imagem} alt={titulo} className="card-image" />
        <div className="card-body">
          <h3>{titulo}</h3>
          <p>{descricao}</p>
        </div>
      </div>
    )
  }
  
  export default Card
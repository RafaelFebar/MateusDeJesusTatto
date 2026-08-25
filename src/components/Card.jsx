import './Card.css'

const Card = ({ nome, cidade, texto }) => (
  <div className="card">
    <span className="card__quote">"</span>
    <p className="card__texto">{texto}</p>
    <div className="card__footer">
      <p className="card__nome">{nome}</p>
      <p className="card__cidade">{cidade}</p>
    </div>
  </div>
)

export default Card

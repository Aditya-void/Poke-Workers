
function Card(props) {
 
  return (
    <>
    <div className="card">
        
      <div className="profile">
        <img className="icon" src={props.img}/>
        <h1>{props.name}</h1>
        <h2>{props.profession}</h2>
      </div>

      <div className="sec">
        <div className="rating">⭐{props.rating}</div>
        <div className="earn">${props.earn}+</div>
        <div className="rate">${props.rate}/hr</div>
      </div>

      <div className="footer">
        <div className="touch">Get in touch</div>
        <div className="mark"></div>
      </div>
    </div>
    </>
  )
}

export default Card

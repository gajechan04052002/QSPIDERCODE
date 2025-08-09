
let Box=(props)=>{
    return (
      <div className="box">
        <img src={props.imageSrc} alt="This is image" />
        <div className="innerbox">
          <h2>Product Name: {props.productName}</h2>
          <h3>price is :{props.price}</h3>
        </div>
      </div>
    );
}
export default Box
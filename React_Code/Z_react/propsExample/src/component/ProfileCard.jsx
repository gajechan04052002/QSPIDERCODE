let ProfileCard = (props) => {
  console.log(props);
  let { productName, price, photo } = props;
  return (
    <div className="card">
      <img src={photo} alt="" />
      <h1>profile Card</h1>

      <h2>product name is :{productName}</h2>
      <h1>price is :{price}</h1>
    </div>
  );
};
export default ProfileCard;

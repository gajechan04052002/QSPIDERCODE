import React, {useEffect, useState } from 'react'

const Allproducts = () => {

    
     let [data, setdata] = useState([]);

     let getData = async () => {
       let res = await fetch("https://fakestoreapi.com/products");
       let products = await res.json();
       setdata(products);
     };

     useEffect(()=>{
        getData()
     },[])

      return (
        <>
          <div className="main">
            {
                data.map((e)=>{
                        return (
                          <div className="card" key={e.id}>
                            <img src={e.image} alt="This is image" />
                            <h3>{e.title}</h3>
                            <h4>Description:</h4>
                            <h4 style={{ overflow: "scroll", height: "100px" }}>
                              {e.description}
                            </h4>
                            <div className="foot">
                      
                                <h4>Price : {e.price}</h4>
                            
                              <h4>Rating : {e.rating.rate}</h4>
                            </div>
                            <button>Buy</button>
                          </div>
                        );
                })
            
            }
          </div>
        </>
      );

}

export default Allproducts
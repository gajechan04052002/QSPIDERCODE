import Navbar from "./components/Navbar";
import Box from "./components/Box";
import Footer from "./components/Footer";
let App=()=>{
    return (
      <div>
        <Navbar />

        <div className="section1">
          <h2>Welcome to First React Page </h2>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut,
            voluptatum.
          </p>
        </div>

        <div className="section2">
          <Box
            productName={"Laptop"}
            price={50000}
            imageSrc={"https://advanti.com/images/product/11081310314l.jpg"}
          />
          <Box
            productName={"Mobile"}
            price={30000}
            imageSrc={
              "https://th.bing.com/th/id/OIP.NiLYvmNpm23KbG6kDbbWTAHaFj?rs=1&pid=ImgDetMain"
            }
          />
          <Box
            productName={"Television"}
            price={20000}
            imageSrc={
              "https://images.samsung.com/is/image/samsung/ae_UA46EH6030RXZN_005_Front_black?$L2-Thumbnail$"
            }
          />
        </div>
        <Footer
          imageSrc={
            "https://1.bp.blogspot.com/-6WVbYc4VaJY/YQAGAOUuKrI/AAAAAAAAAkY/kCvM8hSiMIEnwL2v8zZ8bYP0X1OWdVETwCLcBGAsYHQ/instragram.png"
          }
        />
      </div>
    );
}
export default App
// import React from 'react';

// // const Products = () => {
// //   const relatedProducts = [
// //     { id: 1, name: "iPhone 15", price: 75000 },
// //     { id: 2, name: "Samsung S25", price: 70000 },
// //     { id: 3, name: "OnePlus 13", price: 55000 }
// //   ];

// //   return (
// //     <div>
// //       {relatedProducts.map((product) => (
// //         <div
// //           key={product.id}

// //         >
// //           <h3>Product Id: {product.id}</h3>
// //           <h3>Product Name: {product.name}</h3>
// //           <h3>Product Price: ₹{product.price}</h3>

// //           <button>+</button>
// //           <button>-</button>

// //           <br />
// //           <br />

// //           <button>Add to Cart</button>
// //           <button style={{ marginLeft: "10px" }}>
// //             Buy Now
// //           </button>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default Products;\
// import { useState } from 'react';

// const Products = () => {
//   const relatedProducts = [
//     { id: 1, name: "iPhone 15", price: 75000 },
//     { id: 2, name: "Samsung S25", price: 70000 },
//     { id: 3, name: "OnePlus 13", price: 55000 },
//     { id: 4, name: "Google Pixel 10", price: 65000 },
//     { id: 5, name: "Oppo Find X", price: 45000 },
//     { id: 6, name: "Vivo V40", price: 35000 },
//     { id: 7, name: "Realme GT", price: 30000 },
//     { id: 8, name: "Nothing Phone", price: 40000 },
//     { id: 9, name: "Moto Edge", price: 28000 },
//     { id: 10, name: "Xiaomi 15", price: 50000 }
//   ];

 

//   const [products] = useState(relatedProducts);

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexWrap: "wrap",
//         gap: "20px",
//         padding: "20px"
//       }}
//     >
//       {products.map((product, index) => (
//         <div
//           key={product.id}
//           style={{
//             border: "1px solid black",
//             backgroundColor: colors[index],
//             width: "250px",
//             padding: "15px",
//             borderRadius: "10px"
//           }}
//         >
//           <h3>Product Id: {product.id}</h3>
//           <h3>Product Name: {product.name}</h3>
//           <h3>Product Price: ₹{product.price}</h3>

//           <div style={{ marginTop: "15px" }}>
//             <button
//               style={{
//                 width: "40px",
//                 height: "40px",
//                 borderRadius: "50%",
//                 marginRight: "10px"
//               }}
//             >
//               +
//             </button>

//             <button
//               style={{
//                 width: "40px",
//                 height: "40px",
//                 borderRadius: "50%"
//               }}
//             >
//               -
//             </button>
//           </div>

//           <div style={{ marginTop: "15px" }}>
//             <button>Add to Cart</button>

//             <button style={{ marginLeft: "10px" }}>
//               Buy Now
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Products;

// import { useState } from 'react';

// import '../index.css';

// const Products = () => {
//    const relatedProducts = [
//   { id: 1, name: "iPhone 15", price: 79999 },
//   { id: 2, name: "Samsung Galaxy S24", price: 74999 },
//   { id: 3, name: "OnePlus 12", price: 64999 },
//   { id: 4, name: "Redmi Note 13", price: 17999 },
//   { id: 5, name: "Realme GT 6", price: 39999 },
//   { id: 6, name: "Vivo V30", price: 32999 },
//   { id: 7, name: "Oppo Reno 11", price: 35999 },
//   { id: 8, name: "Google Pixel 8", price: 70999 },
//   { id: 9, name: "iPhone 14", price: 69999 },
//   { id: 10, name: "Samsung Galaxy A55", price: 38999 },

//   { id: 11, name: "HP Pavilion Laptop", price: 58999 },
//   { id: 12, name: "Dell Inspiron 15", price: 54999 },
//   { id: 13, name: "Lenovo ThinkPad", price: 89999 },
//   { id: 14, name: "MacBook Air M2", price: 114999 },
//   { id: 15, name: "Asus ROG Strix", price: 129999 },
//   { id: 16, name: "Acer Aspire 7", price: 59999 },
//   { id: 17, name: "Microsoft Surface Laptop", price: 99999 },
//   { id: 18, name: "HP Victus Gaming Laptop", price: 84999 },
//   { id: 19, name: "Dell XPS 13", price: 124999 },
//   { id: 20, name: "Lenovo Legion 5", price: 94999 },

  
// ];

//      const [products, setProducts] = useState(relatedProducts);
    




//     return (



//         <div className="container mt-5">
//             <div className="row">
//                 {products.map((product) => (
//                     <div className="col-md-3 mb-4" key={product.id}>
//                         <div
//                             className="card p-3 shadow h-100"

//                             style={{
                                
//                                 backgroundColor: '#0e0b02',
//                                 fontFamily: 'Poppins, sans-serif',
//                                 color:'white'
                    
//                             }}
//                         >
//                             <h5>Product Id: {product.id}</h5>
//                             <h5>Product Name: {product.name}</h5>
//                             <h5>Product Price: ₹{product.price}</h5>

//                             {/* + and - buttons */}
//                             <div className="d-flex gap-2 mt-3">
//                                 <button 
//                                     className="btn btn-primary rounded-circle"
//                                     style={{
//                                         width: '60px',
//                                         height: '60px',
//                                         fontSize: '24px'
//                                     }}
//                                 >
//                                     +
//                                 </button>

//                                 <button
//                                     className="btn btn-secondary rounded-circle"
//                                     style={{
//                                         width: '60px',
//                                         height: '60px',
//                                         fontSize: '24px'
//                                     }}
//                                 >
//                                     -
//                                 </button>
//                             </div>

//                             {/* Add to Cart and Buy Now */}
//                             <div className="d-flex gap-2 mt-3">
//                                 <button className="btn btn-success">
//                                     Add to Cart
//                                 </button>

//                                 <button className="btn btn-warning">
//                                     Buy Now
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default Products;










import { useState } from "react";
import "../index.css";

const Products = () => {
  const relatedProducts = [
    { id: 1, name: "iPhone 15", price: 79999 },
    { id: 2, name: "Samsung Galaxy S24", price: 74999 },
    { id: 3, name: "OnePlus 12", price: 64999 },
    { id: 4, name: "Redmi Note 13", price: 17999 },
    { id: 5, name: "Realme GT 6", price: 39999 },
    { id: 6, name: "Vivo V30", price: 32999 },
    { id: 7, name: "Oppo Reno 11", price: 35999 },
    { id: 8, name: "Google Pixel 8", price: 70999 },
    { id: 9, name: "iPhone 14", price: 69999 },
    { id: 10, name: "Samsung Galaxy A55", price: 38999 },
    { id: 11, name: "HP Pavilion Laptop", price: 58999 },
    { id: 12, name: "Dell Inspiron 15", price: 54999 },
    { id: 13, name: "Lenovo ThinkPad", price: 89999 },
    { id: 14, name: "MacBook Air M2", price: 114999 },
    { id: 15, name: "Asus ROG Strix", price: 129999 },
    { id: 16, name: "Acer Aspire 7", price: 59999 },
    { id: 17, name: "Microsoft Surface Laptop", price: 99999 },
    { id: 18, name: "HP Victus Gaming Laptop", price: 84999 },
    { id: 19, name: "Dell XPS 13", price: 124999 },
    { id: 20, name: "Lenovo Legion 5", price: 94999 },
    { id: 21, name: "Sony WH-1000XM5", price: 29999 },
    { id: 22, name: "Boat Airdopes", price: 1999 },
    { id: 23, name: "JBL Speaker", price: 4999 },
    { id: 24, name: "Noise Smartwatch", price: 2999 },
    { id: 25, name: "Fire-Boltt Watch", price: 2499 },
    { id: 26, name: "Apple AirPods Pro", price: 24999 },
    { id: 27, name: "Samsung Buds 2", price: 11999 },
    { id: 28, name: "Realme Buds Air", price: 3999 },
    { id: 29, name: "Bose QuietComfort", price: 32999 },
    { id: 30, name: "Sony Extra Bass Speaker", price: 7999 },
    { id: 31, name: "Nike Air Force 1", price: 8999 },
    { id: 32, name: "Adidas Ultraboost", price: 12999 },
    { id: 33, name: "Puma Running Shoes", price: 4999 },
    { id: 34, name: "Reebok Training Shoes", price: 3999 },
    { id: 35, name: "Woodland Boots", price: 5999 },
    { id: 36, name: "HRX Sports Shoes", price: 2999 },
    { id: 37, name: "Sparx Casual Shoes", price: 1999 },
    { id: 38, name: "Campus Shoes", price: 1799 },
    { id: 39, name: "Nike Revolution", price: 5999 },
    { id: 40, name: "Adidas Stan Smith", price: 7499 }
  ];

  // add quantity to each product
 // add quantity to each product
  const [products, setProducts] = useState(
    relatedProducts.map((p) => ({ ...p, quantity: 0 }))
  );

  // INCREASE the quantity button
  const increaseButton = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease the quantity button
  const decreaseHandling = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity > 0 ? item.quantity - 1 : 0
            }
          : item
      )
    );
  };

  return (
    <div className="container mt-5">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <div
              className="card p-3 shadow h-100"
              style={{
                backgroundColor: "#0e0b02",
                fontFamily: "Poppins, sans-serif",
                color: "white"
              }}
            >
              <h5>Product Id: {product.id}</h5>
              <h5>Product Name: {product.name}</h5>
              <h5>Product Price: ₹{product.price}</h5>

              {/* Quantity */}
              <h4>Quantity: {product.quantity}</h4>

              {/* + and - buttons */}
              <div className="d-flex gap-2 mt-3">
                <button
                  onClick={() => increaseButton(product.id)}
                  className="btn btn-primary rounded-circle"
                  style={{
                    width: "60px",
                    height: "60px",
                    fontSize: "24px"
                  }}
                >
                  +
                </button>

                <button
                  onClick={() => decreaseHandling(product.id)}
                  className="btn btn-secondary rounded-circle"
                  style={{
                    width: "60px",
                    height: "60px",
                    fontSize: "24px"
                  }}
                >
                  -
                </button>
              </div>

              {/* Buttons */}
              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-success">Add to Cart</button>
                <button className="btn btn-warning">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;







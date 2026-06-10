// import React, { useState } from "react";
// import Products from "./Products";

// const Home = () => {
//   const [showProducts, setShowProducts] = useState(false);

//   return (
//     <div
//       style={{
//         textAlign: "center",
//         minHeight: "100vh",
//         backgroundColor: "#0c3d67",
//         padding: "30px",
//         color:'violet'
//       }}
//     >
//       <h1>🛒 Online Product Store</h1>

//       <h3>Welcome to Our Shopping Website</h3>

//       <p>
//         Find the latest mobiles at the best prices.
//       </p>

//       <button
//         onClick={() => setShowProducts(!showProducts)}
//         style={{
          
//           padding: "10px 20px",
//           fontSize: "18px",
//           cursor: "pointer"
//         }}
//       >
//         {showProducts ? "Hide Details" : "View Details"}
//       </button>

//       {showProducts && <Products />}
//     </div>
//   );
// };

// export default Home;



import React, { useState } from "react";
import Products from "./Products";

const Home = () => {
  const [showProducts, setShowProducts] = useState(false);

  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#b014cb",
        padding: "30px",
        color: "white"
      }}
    >
      <h1>🛒 Online Product Store</h1>

      <h3>Welcome to Our Shopping Website</h3>

      <p>Find the latest mobiles at the best prices.</p>

      <button
        onClick={() => setShowProducts(!showProducts)}
        style={{
          padding: "12px 25px",
          fontSize: "30px",
          cursor: "pointer",
          borderRadius: "30px",
          backgroundColor: "#ff6b6b",
          color: "white",
          border: "none",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
          transition: "0.3s ease"
        }}
        onMouseOver={(e) =>
          (e.target.style.backgroundColor = "#ff3b3b")
        }
        onMouseOut={(e) =>
          (e.target.style.backgroundColor = "#ff6b6b")
        }
      >
        {showProducts ? "Hide Details" : "View Details"}
      </button>

      {showProducts && <Products />}
    </div>
  );
};

export default Home;
import React from "react";

const Navbar = () => {
  return (
    <nav
      style={{
        backgroundColor: "#131921",
        color: "white",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      
      <h1 style={{ margin: 0 }}>amazon.in</h1>

      {/* Search Bar */}
      <div
        style={{
          display: "flex",
          width: "50%",
        }}
      >
        <select
          style={{
            padding: "10px",
            border: "none",
          }}
        >
          <option>All</option>
        </select>

        <input
          type="text"
          placeholder="Search Amazon.in"
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            outline: "none",
          }}
        />

        <button
          style={{
            backgroundColor: "#febd69",
            border: "none",
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          🔍
        </button>
      </div>

      {/* Right Side */}
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
        }}
      >
        <div>
          <small>Hello, Sign in</small>
          <br />
          <strong>Account & Lists</strong>
        </div>

        <div>
          <small>Returns</small>
          <br />
          <strong>& Orders</strong>
        </div>

        <div>
          🛒 <strong>Cart</strong>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
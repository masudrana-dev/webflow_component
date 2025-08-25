// import React, { useState } from "react";
// import ReactDOM from "react-dom";

// const PricingCalculator = () => {
//   const [users, setUsers] = useState(5);

//   const pricePerUser = 10;
//   const total = users * pricePerUser;

//   return (
//     <div style={{ 
//       fontFamily: "Arial", 
//       padding: "20px", 
//       border: "1px solid #ddd", 
//       borderRadius: "12px",
//       maxWidth: "300px",
//       margin: "auto"
//     }}>
//       <h3>Pricing Calculator</h3>
//       <p>Users: {users}</p>
//       <input 
//         type="range" 
//         min="1" 
//         max="100" 
//         value={users} 
//         onChange={(e) => setUsers(e.target.value)} 
//         style={{ width: "100%" }}
//       />
//       <h4>Total: ${total}</h4>
//     </div>
//   );
// };

// ReactDOM.render(<PricingCalculator />, document.getElementById("react-widget"));
import React, { useState } from "react";

// Make it a default export so you can import easily
const PricingCalculator = () => {
  const [users, setUsers] = useState(5);

  const pricePerUser = 10;
  const total = users * pricePerUser;

  return (
    <div style={{ 
      fontFamily: "Arial", 
      padding: "20px", 
      border: "1px solid #ddd", 
      borderRadius: "12px",
      maxWidth: "300px",
      margin: "auto"
    }}>
      <h3>Pricing Calculator</h3>
      <p>Users: {users}</p>
      <input 
        type="range" 
        min="1" 
        max="100" 
        value={users} 
        onChange={(e) => setUsers(e.target.value)} 
        style={{ width: "100%" }}
      />
      <h4>Total: ${total}</h4>
    </div>
  );
};

export default PricingCalculator;

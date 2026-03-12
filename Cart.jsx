// import React from "react";

// function cartt(){
//     return(
//         <>
        
//       <h2>Cart</h2>
//       <ul>
//         {cart.map((item) => (
//           <li key={item.id}>
//             {item.name} - ${item.price}
//           </li>
//         ))}
//       </ul>
//         </>

//     )
// }
// export default cartt;

// CartPage.js

// import React from 'react';

// const CartPage = ({ cartItems }) => {
//   return (
//     <div>
//       <h1>Cart Page</h1>
//       <ul>
//         {cartItems.map((item) => (
//           <li key={item.id}>
//             {item.name} - ${item.price}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default CartPage;

// CartPage.js

// import React from 'react';

// const CartPage = ({ cartItems }) => {
//   return (
//     <div>
//       <h1>Cart Page</h1>
//       <ul>
//         {cartItems && cartItems.length > 0 ? (
//           cartItems.map((item) => (
//             <li key={item.id}>
//               {item.name} - ${item.price}
//             </li>
//           ))
//         ) : (
//           <li>No items in the cart</li>
//         )}
//       </ul>
//     </div>
//   );
// };

// export default CartPage;


// CartPage.js

import React from 'react';
import { useCart } from './Cartcontext';

const CartPage = () => {
  const { cartItems } = useCart();

  return (
    <div>
      <h1>Cart Page</h1>
      <ul>
        {cartItems && cartItems.length > 0 ? (
          cartItems.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price}
            </li>
          ))
        ) : (
          <li>No items in the cart</li>
        )}
      </ul>
    </div>
  );
};

export default CartPage;

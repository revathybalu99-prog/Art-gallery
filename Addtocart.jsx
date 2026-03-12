// // import React, { useState } from 'react';
// // import Card from './Card';

// // const ParentComponent = () => {
// //   const [cart, setCart] = useState([]);

// //   const addToCart = (product) => {
// //     setCart([...cart, product]);
// //   };

// //   return (
// //     <div>
// //       {/* Other components or content */}
// //       <Card
// //         title="Product Title"
// //         description="Product Description"
// //         imageUrl="product_image_url.jpg"
// //         onAddToCart={() =>
// //           addToCart({
// //             title: 'Product Title',
// //             description: 'Product Description',
// //             imageUrl: 'product_image_url.jpg',
// //           })
// //         }
// //       />
// //       {/* Render other cards or components */}
// //     </div>
// //   );
// // };

// // export default ParentComponent;

// import React, { useState } from 'react';

// const AddToCart = () => {
//   // State to store cart items
//   const [cart, setCart] = useState([]);

//   // Function to add item to cart
//   const addToCart = (item) => {
//     setCart([...cart, item]);
//   };

//   return (
//     <div>
//       <h1>Product Page</h1>
//       <button onClick={() => addToCart({ id: 1, name: 'Product 1', price: 10 })}>
//         Add Product 1 to Cart
//       </button>
//       <button onClick={() => addToCart({ id: 2, name: 'Product 2', price: 15 })}>
//         Add Product 2 to Cart
//       </button>

//     </div>
//   );
// };

// export default AddToCart;

// ProductPage.js

// import React from 'react';
// import { Link } from 'react-router-dom';

// const ProductPage = () => {
//   const addToCart = (productId) => {
//     // Logic to add the product to the cart
//     // You can use state management or pass data to the CartPage component via props
//   };

//   return (
//     <div>
//       <h1>Product Page</h1>
//       <button onClick={() => addToCart(1)}>Add Product 1 to Cart</button>
//       <button onClick={() => addToCart(2)}>Add Product 2 to Cart</button>
//       <Link to="/cart">Go to Cart</Link>
//     </div>
//   );
// };

// export default ProductPage;

// ProductPage.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './Cartcontext';

// import { useCart } from './CartContext';

const ProductPage = () => {
//   const { addToCart } = useCart();
const { addToCart } = useCart();
  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div>
      <h1>Product Page</h1>
      <button onClick={() => handleAddToCart({ id: 1, name: 'Product 1', price: 10 })}>
        Add Product 1 to Cart
      </button>
      <button onClick={() => handleAddToCart({ id: 2, name: 'Product 2', price: 15 })}>
        Add Product 2 to Cart
      </button>
      <Link to="/cart">Go to Cart</Link>
    </div>
  );
};

export default ProductPage;

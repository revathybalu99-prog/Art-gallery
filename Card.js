// // Card.js
// import React from 'react';

// const Card = ({ title, description, imageUrl }) => {
//   return (
//     <div className="card">
//       <img src={imageUrl} alt={title} />
//       <div className="card-info">
//         <h2>{title}</h2>
//         <p>{description}</p>
//         <button className="btn bg-info" onClick={onAddCart}>Add to cart</button>
//       </div>
//     </div>
//   );
// };

// export default Card;

import React from 'react';

const Card = ({ title, description, imageUrl, onAddToCart }) => {
  return (
    <div className="card">
      <img src={imageUrl} alt={title} />
      <div className="card-info">
        <h2>{title}</h2>
        <p>{description}</p>
        <button className="btn bg-info"  style={{ display: 'block', margin: '10px auto' }}  onClick={onAddToCart}>
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default Card;

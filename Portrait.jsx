import React from "react";
import Card from "./Card";
import { poo1, poo2, poo3, poo4, poo5, poo6, poo7, poo8 } from "./assert";

function Portrait(){
    return(
        <>
         <div className="top " style={{ textAlign: "center", fontFamily: "Adobe Garamond Pro Bold" }}>
                <h1 style={{ fontFamily: "Algerian" }}>PORTRAIT</h1>
                <br />
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum ."</p>
                <br />
            </div>

            <div className="App d-flex">
                <Card 
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={poo1}
                    
                />
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={poo2}
                />
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={poo3}
                />
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={poo4}
                />
                </div>
                <div className="App d-flex">
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={poo5}
                />
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={poo6}
                />
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={poo7}
                />
                <div>
                <Card
                title="Sample Card"
                description="This is a sample card with an image."
                imageUrl={poo8}
                
            />
            

            </div>
            </div>

        
        </>


    )
}

export default Portrait;


// import React, { useState } from 'react';
// import Img from "../src/assert/ha1.jpeg";

// function App() {
//   // Step 2: Create a state variable for the cart
//   const [cart, setCart] = useState([]);

//   // Step 4: Implement a click handler to add an item to the cart
//   const addToCart = (item) => {
//     setCart([...cart, item]);
//   };

//   // Sample data for card images
//   const cardImages = [
//     {
//       id: 1,
//       name: 'Item 1',
//       imageSrc: {Img},
//     },
//     {
//       id: 2,
//       name: 'Item 2',
//       imageSrc: 'image2.jpg',
//     },
//     // Add more items here
//   ];

//   return (
//     <div>
//       <h1>Shopping Cart</h1>
//       <div className="cart">
//         <h2>Cart</h2>
//         <ul>
//           {cart.map((item) => (
//             <li key={item.id}>{item.name}</li>
//           ))}
//         </ul>
//       </div>
//       <div className="card-container">
//         {cardImages.map((item) => (
//           <div className="card" key={item.id}>
//             <img src={item.imageSrc} alt={item.name} />
//             <h3>{item.name}</h3>
//             {/* Step 3: Render the cart icon and add click handler */}
//             <button onClick={() => addToCart(item)}>Add to Cart</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

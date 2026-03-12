import React from "react";
import { hand1, hand2, hand3, hand4, hand5, hand6, hand7, hand8 } from "./assert";
import Card from "./Card";

function HandMade(){
    return(
        <>
        
        <div className="top" style={{ textAlign: "center", fontFamily: "Adobe Garamond Pro Bold" }}>
                <h1 style={{ fontFamily: "Algerian" }}>Handmade Painting</h1>
                <br />
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>
                <br />
            </div>

            <div className="App d-flex ">
                
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand1}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand2}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand3}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand4}
                />
            </div>
        
            <div className="App d-flex ">
                
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand5}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand6}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand7}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={hand8}
                />
            </div>
        </>
    )
}

export default HandMade;
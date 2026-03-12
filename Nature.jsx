import React from "react";
import Card from "./Card";
import { naa, naa1, naa2, naa3, naa4, naa5, naa6 } from "./assert";

function Nature(){
    return(
        <>
            <div className="top" style={{ textAlign: "center", fontFamily: "Adobe Garamond Pro Bold" }}>
                <h1 style={{ fontFamily: "Algerian" }}>Nature</h1>
                <br />
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>
                <br />
            </div>


            <div className="App d-flex">
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={naa}
                    
                />
                

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={naa1}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={naa2}
                />
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={naa3}
                />
            </div>


            <div className="App d-flex">
                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={naa4}
                    
                />
                

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={naa5}
                />

                <Card
                    title="Sample Card"
                    description="This is a sample card with an image."
                    imageUrl={naa6}
                />
                
            </div>

        </>


    )
}

export default Nature;
import React from "react";
import { hand4, hand6, hand7, hand8, ima, ima1, ima2, naa, naa1, naa2, naa3, poo1, poo2, poo3, poo4 } from "./assert";
import Card from "./Card";
import { Link } from "react-router-dom";

    

function Home() {
    return (
        <>

            <div id="carouselExampleIndicators" class="carousel slide" style={{ tabSize: "50%" }}>
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                </div>
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img src={ima2} class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src={ima1} class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src={ima} class="d-block w-100" alt="..." />
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon bg-dark" aria-hidden="true"></span>
                    <span class="visually-hidden ">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                    <span class="carousel-control-next-icon bg-dark" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
            <hr />
            <div className="top" style={{ textAlign: "center", fontFamily: "Adobe Garamond Pro Bold" }}>
                <h1 style={{ fontFamily: "Algerian" }}>Nature</h1>
                <br />
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>
                <br />
            </div>


            <div className="App d-flex" style={{ textAlign: 'center' }} >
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
            <div className="" style={{ textAlign:'center',marginTop: '20px' }}>
                <Link to="Nature">
                    <button className="btn bg-info">Get more</button>
                </Link>
            </div>
            <hr />

            <div className="top" style={{ textAlign: "center", fontFamily: "Adobe Garamond Pro Bold" }}>
                <h1 style={{ fontFamily: "Algerian" }}>PORTRAIT</h1>
                <br />
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>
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
            <div className="" style={{ textAlign:'center',marginTop: '20px' }}>
                <Link to="Portrait">
           <button className="btn bg-info" >Get more</button>
           </Link>
           </div>
            <hr />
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
                    imageUrl={hand4}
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
            <div className="" style={{ textAlign:'center',marginTop: '20px' }}>
                <Link to="Portrait">
           <button className="btn bg-info" >Get more</button>
           </Link>
           </div>
           <hr/>
            <br />
        </>
    )
}
export default Home;
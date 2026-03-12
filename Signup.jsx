import React, { useState } from "react";

function Signin() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneno, setPhoneno] = useState("");

    const Sign = () => {
        if (name === "") {
            alert("Enter the name");
        } else if (email === "") {
            alert("Enter the email");            
        } else if (phoneno === ""){
            alert("Enter the phoneno");
        } 
        else {
            alert("Registration successful");
        }
    }

    const handlePhoneInputChange = (e) => {
        
        const numericValue = e.target.value.replace(/[^0-9]/g, '');
        setPhoneno(numericValue);
    }



    return (
        <>
            <form >
                <div className="row" style={{ paddingBottom: "50px" }}>
                    <div className="col-4"></div>
                    <div className="border border-success col-4 mt-5 mb-3" style={{ boxShadow: "10px 5px 5px 5px purple" }}>
                        <h1 className="text-center" style={{ fontFamily: "ALGERIAN" }}>Sign Up</h1>
                        <label className="form-label" style={{ fontFamily: "Elephant" }}>First Name :</label>
                        <input className="form-control" type="text" placeholder="Enter your first name" value={name} onChange={(e) => setName(e.target.value)} />
                        <label className="form-label" style={{ fontFamily: "Elephant" }}>Last Name :</label>
                        <input className="form-control" type="text" placeholder="Enter your last name" required/>
                        <label className="form-label" style={{ fontFamily: "Elephant" }}>Email :</label>
                        <input className="form-control" type="Email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <label className="form-label" style={{ fontFamily: "Elephant" }}>Phone Number :</label>
                        <input className="form-control" type="text" placeholder="Enter your number" value={phoneno} onChange={handlePhoneInputChange} />
                        <br />
                        <br />
                        <button className="btn bg-success"  onClick={Sign} style={{ marginLeft: "150px" }}>Sign In</button>
                        <div className="text-center">
                        </div>
                        <br />
                    </div>
                </div>
            </form>
            <div className="col-4"></div>
        </>
    )
}

export default Signin;

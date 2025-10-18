import React, { useState } from "react";
import "./myform.css"

const Myform=()=>{
    const[formdata,setFormdata]=useState({
        name:"",
        email:"",
        phone:"",
        city:""
    })
    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handlesubmit=(e)=>{
    e.preventDefault();
      const url="http://localhost:5000/employe/add-emply";
  fetch(url,{
    method:"POST",
    headers:{
      "Content-Type" : "application/json"
    },
    body:JSON.stringify(formdata),
  })
  .then((res)=>res.json())
  .then((data)=>{
    console.log("data saved")
    setFormdata({
      name:"",
      email:"",
      phone:"",
      city:""
    })
  
  })
  .catch((error)=>{
      console.error(error)
    })
  }

    return(
        <div>
            <div className=" form-container">
                <form className="form-div" onSubmit={handlesubmit}>
                    <label className="form-labels">Employe Name</label>
                    <input
                    type="text"
                    name="name"
                    value={formdata.name}
                    onChange={handleChange}
                    />
                    <br/>
                    <label className="form-labels">Employe Email</label>
                    <input
                    type="text"
                    name="email"
                    value={formdata.email}
                    onChange={handleChange}
                    />
                    <br/>
                     <label className="form-labels">Employe Phone</label>
                    <input
                    type="text"
                    name="phone"
                    value={formdata.phone}
                    onChange={handleChange}
                    />
                    <br/>
                     <label className="form-labels">Employe City</label>
                    <input
                    type="text"
                    name="city"
                    value={formdata.city}
                    onChange={handleChange}
                    />
                    <button type="submit" >Submit</button>

                </form>
            </div>

        </div>
    )
}
export default Myform;
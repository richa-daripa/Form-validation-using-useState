import React, { useState } from "react";
import './App.css'

function EmployeeValidationForm() {

  const initialState={
    name:"",
    email:"",
    employeeId:"",
    joiningDate:""
  }
 
  const[formData, setformData]=useState(initialState);

  const isNameValid= /^[A-Za-z ]{4,}$/.test(formData.name);
  const isEmailValid= /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isIDValid=/^[0-9]{6}$/.test(formData.employeeId);
  const isJodValid= new Date(formData.joiningDate)<new Date();

  const isFormValid=isNameValid && isEmailValid && isIDValid && isJodValid;

  const handleChange=(e)=>{
    const{name,value}=e.target;

    setformData((prev)=>({
      ...prev, [name]:value
    }))
  }

    const handleSubmit=(e)=>{
    e.preventDefault();
    
    if(!isFormValid) return;

    setformData(initialState);
  }

  return (
    <div className="container">
      <div className="form-group">
        <input
          type="text"
          name="name"
          value={formData.name}
          placeholder="Name"
          onChange={handleChange}
        />
        {!isNameValid && <p className="error">
          Name must be at least 4 characters long and only contain letters and spaces
        </p> }
      </div>
      <div className="form-group">
        <input
          type="text"
          name="email"
          value={formData.email}
          placeholder="Email"
          onChange={handleChange}
        />
        {!isEmailValid && <p className="error">Email must be a valid email address</p> }
      </div>
      <div className="form-group">
        <input
          type="text"
          name="employeeId"
          value={formData.employeeId}
          placeholder="Employee ID"
          onChange={handleChange}
        />
        {!isIDValid && <p className="error">Employee ID must be exactly 6 digits</p> }
      </div>
      <div className="form-group">
        <input
          type="date"
          name="joiningDate"
          value={formData.joiningDate}
          placeholder="Joining Date"
          onChange={handleChange}
        />
        {
          !isJodValid && <p className="error">Joining Date cannot be in the future</p>
        }
        
      </div>
      <button type="submit" onClick={handleSubmit} disabled={!isFormValid}>
        Submit
      </button>
    </div>
  );
}

export default EmployeeValidationForm;

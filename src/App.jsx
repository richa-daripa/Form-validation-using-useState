import { useState } from 'react'
import './App.css'
import { idRegex, nameRegex } from './validationRegex';

function App() {
  const [formData, setFormData] = useState({
    name: "",
    id: "",
    dob: "",
  });

  const [errMsg, setErrMsg] = useState({
    name: "Name is required",
    id: "ID is required",
    dob: "DOB is required"
  });

  /*

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData, [name]: value
    })
  }

  // validates all fields when submitting

  const validForm = () => {
    const error = {};

    if (!formData.name.trim()) {
      error.name = "Name is required";
    } else if (!nameRegex.test(formData.name)) {
      error.name = "Name should be of atleast 4 characters and contain only letters";
    }

    if (!formData.id.trim()) {
      error.id = "ID is required";
    } else if (!idRegex.test(formData.id)) {
      error.id = "ID should contain only numbers and of 6 digits";
    }

    if (!formData.dob.trim()) {
      error.dob = "Date of birth  is required";
    } else if (new Date(formData.dob) > new Date()) {
      error.dob = "DOB cannot be a future date";
    }

    setErrMsg(error);

    return Object.keys(error).length === 0 //checks whether there are any errors.
  }

    const handleSubmit = (e) => {
    e.preventDefault();

    if (validForm()) {
      console.log("Form Data:", formData);

      setFormData({
        name: "", id: "", dob: ""
      });

      setErrMsg({});
    }
  }
    */


  // validates only the field currently being edited

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev, [name]: value
    }))

    let errors = "";

    if (name === 'name') {
      if (!value.trim()) {
        errors = "Name is required";
      } else if (!nameRegex.test(value)) {
        errors = "Name should be of atleast 4 characters and contain only letters and space";
      }
    }

    if (name === 'id') {
      if (!value.trim()) {
        errors = "ID is required";
      } else if (!idRegex.test(value)) {
        errors = "ID should contain only numbers and of 6 digits";
      }
    }

    if (name === 'dob') {
      if (!value.trim()) {
        errors = "Date of birth is required";
      } else if (new Date(value) > new Date()) {
        errors = "DOB cannot be a future date";
      }
    }

    setErrMsg((prev) => ({
      ...prev, [name]: errors
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    setFormData({
      name: "", id: "", dob: ""
    });

    setErrMsg({
      name: "Name is required",
      id: "ID is required",
      dob: "DOB is required"
    });
  }


  const hasErrors = Object.values(errMsg).some(
    err => err !== ""
  )

  return (
    <div className='container'>
      <h2>Form Validation</h2>

      <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <label>Name</label>
          <input type="text" name='name' value={formData.name} placeholder="Enter your name" onChange={handleChange} />
          {
            errMsg.name &&
            <p className='error'>{errMsg.name}</p>
          }
        </div>
        <div className='form-group'>
          <label>Employee ID</label>
          <input type="text" name="id" value={formData.id} placeholder='Enter your ID' onChange={handleChange} />
          {
            errMsg.id &&
            <p className='error'>{errMsg.id}</p>
          }
        </div>
        <div className='form-group'>

          <label>Date of Birth</label>
          <input type="date" name="dob" value={formData.dob} placeholder='ENter your date of birth' onChange={handleChange} />
          {
            errMsg.dob &&
            <p className='error'>{errMsg.dob}</p>
          }
        </div >

        <button type='submit' disabled={hasErrors}>Submit</button>
      </form>
    </div>
  )
}

export default App

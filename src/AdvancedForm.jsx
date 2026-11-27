import { useState } from "react"


  function AdvancedForm () {

     const [formData, setFormData] = useState({
        gender : "",
        Country : "Pakistan",
        agree : false
    })

     const handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
      }

      const handleChange = (e) =>{
        const {name, type, checked, value } = e.target;
        setFormData ((prev)=> ({
            ...prev, 
            [name] : type === "checkbox" ? checked : value  
        }))
      }

    return (
        <>
         <form onSubmit={handleSubmit}>
            <h2>Form with Checkbox Radio and Select</h2>

            <label>
            <input 
               type="radio" 
               name="gender"
               value="Male"
               checked= {formData.gender === "Male"}
               onChange={handleChange}
               /> Male 
               </label>
            <br/>

            <label>
            <input 
               type="radio" 
               name="gender"
               value="Female"
               checked= {formData.gender === "Female"}
               onChange={handleChange}
               /> Female
               </label>
            <br/>

            <label>
                Country:
                <select 
                    name="Country" 
                    onChange={handleChange}
                    value={formData.Country}
                    >
                    <option value="Pakistan">Pakistan</option>
                    <option value="india">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                </select>
            </label>
            <br/>

            <label>
                <input 
                   type="checkbox" 
                   name="agree"
                     onChange={handleChange}
                     checked= {formData.agree}
                   />
                I agree to terms and conditions
            </label> 
            
            <button type="submit">Submit</button>
        </form>
        </>
    )
  }

  export default AdvancedForm
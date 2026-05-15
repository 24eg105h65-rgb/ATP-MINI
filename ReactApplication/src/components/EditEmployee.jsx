import { useEffect } from 'react';
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from "react-router";
import axios from "axios"
import { useContext } from "react";
import { counterContextObj } from '../contexts/ContextProvider';


function EditEmployee() {
  const {register,handleSubmit,setValue}= useForm();

  const { state } = useLocation();
  const navigate = useNavigate();
  const {counter,changeCounter}=useContext(counterContextObj);

  useEffect(() => {
    if (!state) {
      // If no state is passed, navigate back to the list of employees
      navigate("/list");
      return;
    }

    setValue("name", state.name);
    setValue("email", state.email);
    setValue("mobile", state.mobile);
    setValue("designation", state.designation);
    setValue("companyName", state.companyName);
  }, [state, navigate, setValue]);
  
  const saveModifiedEmp=async(modifiedEmployee)=>{
    console.log(modifiedEmployee)
    if (!state?._id) {
      // no employee id, cannot save
      return;
    }
    //make http PUT req
    const res=await axios.put(`http://localhost:9000/Employee-api/employee/${state._id}`, modifiedEmployee);
    if(res.status===200){
      navigate("/list")
    }
  }

  if (!state) {
    return <p className="text-center text-xl text-red-600">No employee selected for editing.</p>;
  }

  return (
    <div>
      <h1 className="text-5xl text-center text-green-600">Edit Employee</h1>
      {/* form */}
      <form className=" max-w-md mx-auto mt-10" onSubmit={handleSubmit(saveModifiedEmp)}>
        <input
          type="text"
          placeholder="Enter name "
          {...register("name")}
          className="mb-3 border-2 p-3 w-full rounded-2xl"
        />
        <input
          type="email"
          placeholder="Enter Email "
          {...register("email")}
          className="mb-3 border-2 p-3 w-full rounded-2xl"
        />

        <input
          type="number"
          placeholder="Enter mobile number"
          {...register("mobile")}
          className="mb-3 border-2 p-3 w-full rounded-2xl"
        />
        <input
          type="text"
          placeholder="Enter designation"
          {...register("designation")}
          className="mb-3 border-2 p-3 w-full rounded-2xl"
        />
        <input
          type="text"
          placeholder="Enter name of the company"
          {...register("companyName")}
          className="mb-3 border-2 p-3 w-full rounded-2xl"
        />

        <button type="submit" className="text-2xl rounded-2xl bg-green-600 text-white block mx-auto p-2">
          Save
        </button>
      </form>
          <div>
      <h1 className='text-4xl'>Counter :{counter}</h1>
      <button onClick={changeCounter} className='bg-amber-100'>change</button>
    </div>
    </div>
  );
}


export default EditEmployee;

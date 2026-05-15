
import { useState, useEffect, useContext } from "react";
import {useNavigate} from 'react-router'
import { employeeContextObj } from '../contexts/ContextProvider'

function ListOfEmps() {
  const [emps, setEmps] = useState([]);
  const navigate = useNavigate()
  const { deleteEmployee } = useContext(employeeContextObj)


  const gotoEmployee = (empObj) => {
    //navigate to Employee along with selected emp obj
    navigate("/Employee", {state:empObj});
  };


  const gotoEditEmployee=(empObj) => {
    //navigate to EditEmployee along with selected emp obj
    navigate("/EditEmployee", {state:empObj});
  };

  const handleDelete = async (empId) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      const result = await deleteEmployee(empId);
      if (result.success) {
        setEmps(emps.filter(emp => emp._id !== empId));
      } else {
        alert('Failed to delete employee');
      }
    }
  };

  useEffect(() => {
    async function getEmps() {
      let res = await fetch("http://localhost:9000/Employee-api/employee");
      if (res.status === 200) {
        let resObj = await res.json();
        setEmps(resObj.payload);
      }
    }
    getEmps();
  }, []);

  return (
    <div>
      <h1 className="text-4xl text-center border-2 p-4 mb-5">List of Employees</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {emps.map((empObj) => (
          <div key={empObj._id} className=" bg-red-50 p-5 shadow-2xl rounded-2xl text-center text-2xl ">
            <p>{empObj.email}</p>
            <p className="mb-4">{empObj.name}</p>
            {/* 3 button */}
            <div className="flex justify-around">
              <button onClick={()=>gotoEmployee(empObj)} className="bg-red-500 rounded-2xl p-1 ">View</button>
              <button onClick={() => gotoEditEmployee(empObj)} className="bg-red-500 rounded-2xl p-1 ">Edit</button>
              <button onClick={() => handleDelete(empObj._id)} className="bg-red-500 rounded-2xl p-1 ">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListOfEmps;

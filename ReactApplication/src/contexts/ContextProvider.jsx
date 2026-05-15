import React from 'react'
import { createContext,useState} from 'react'

//create context object
export const counterContextObj= createContext()
export const employeeContextObj = createContext()

function ContextProvider({children}) {
  //state
  const [counter,setCounter]= useState(10);
  const [counter1,setCounter1]= useState(20)
  const [employees, setEmployees] = useState([])
      //function to change state                                     
    const changeCounter=()=>{
      setCounter(counter+1)
    }
        const changeCounter1=()=>{
      setCounter1(counter+1)
    }

  const deleteEmployee = async (empId) => {
    try {
      let res = await fetch(`http://localhost:9000/Employee-api/employee/${empId}`, {
        method: 'DELETE'
      });
      if (res.status === 200) {
        setEmployees(employees.filter(emp => emp._id !== empId));
        return { success: true };
      }
    } catch (error) {
      console.error('Error deleting employee:', error);
      return { success: false, error };
    }
  }

  return (
    <counterContextObj.Provider value={{counter,counter1,changeCounter,changeCounter1}}>
      <employeeContextObj.Provider value={{employees, setEmployees, deleteEmployee}}>
        {children}
      </employeeContextObj.Provider>
    </counterContextObj.Provider>
  
  )
}

export default ContextProvider;
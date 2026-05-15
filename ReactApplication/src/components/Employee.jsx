
import React from 'react'
import { useLocation, Navigate } from 'react-router'

function Employee() {
  //read state received in navigation
  const { state } = useLocation();

  if (!state) {
    return <Navigate to="/list" />;
  }

  return (
    <div className='p-15 text-center text-2xl'>
      <p>{ state.name}</p>
      <p>{ state.email}</p>
      <p>{ state.mobile}</p>
      <p>{ state.designation}</p>
      <p>{ state.companyName}</p>
    </div>
  );
}

export default Employee

import React from 'react';

const userProfile = ({params}:any) => {
  return (
    
        <div className='flex flex-col min-h-screen items-center justify-center py-2'>
      <h1>Profile</h1>
      <hr/>
      <p className='text-4xl'>Profile Page <span>{params.id}</span></p>
    </div>
      
    
  );
}

export default userProfile;

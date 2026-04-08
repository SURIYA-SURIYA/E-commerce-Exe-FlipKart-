import React from 'react'

function Sponsered  () {
  return (
    <>
      <div className='flex'>
        <div className=''>
            <p className='font-bold text-black text-2xl ml-100 mt-10 mb-5'>Need help ?</p>
            <a href='/Contact' className='text-blue-600 ml-100'>Visit the help section <span className='text-black'>or</span> Contact Us</a>
        </div>
      </div>
      <div className='flex items-center justify-center'>
      <div className='flex flex-row w-150 h-40 border-2 border-black rounded m-4'>
       <img className='w-30 h-30 m-auto' src='Images/sponserlogo.png' alt='logo' />
      <img className='w-30 h-35 m-auto' src='Images/family.jpg' alt='family'/>
      <img className='w-70 h-35 m-auto rounded' src='Images/Luex1.jpg' alt='Luxe'/>

      </div>
      
      </div>
    </>
  )
}

export default Sponsered

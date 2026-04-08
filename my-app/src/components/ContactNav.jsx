import React from 'react'

function ContactNav () {
  return (
    <>
      <div className="h-15 flex flex-row ">
        <div className=''>
        <p className="font-extrabold text-blue-600 md:text-5xl p-2">Luxe</p>
        </div>
        
       

       <div className='mt-7 font-bold text-lg'>
        <a href='/Login' className='text-black '>Login</a>
        
       </div>

        <div className='flex mt-7 font-bold text-lg '>
          <a href='/Home' className='text-black ml-2'>Home</a>
        </div>
        

     
      <div>
        <button type='submit 'className='font-bold text-white m-2 text-2xl hover:border-2 border-white px-2 py-1' >Cart</button>
      </div>



      </div>
    
    </>
  )
}

export default ContactNav
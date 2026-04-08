import React from 'react'

const TopNav = () => {
  return (
    <>
    <div className="bg-blue-600 h-15 flex flex-row">
        <div className=''>
        <p className="font-extrabold text-white md:text-5xl p-2">Luxe</p>
        </div>
        <div className='transition-all duration-300  border-transparent hover:border-2 border-white m-1 px-2 py-1' >
          <p className='text-gray-300'>Delivering To Chennai 600028</p>
          <p className='font-bold text-white'>Update location</p>

        </div>
       <div className='flex rounded-sm ml-3'>

        <select name="cars" id="cars" className='outline-none boder boder-white bg-gray-200 mt-1 px-1 py-1 h-12 w-13'>
          <option value="volvo">All</option>
          <option value="saab">Electronics</option>
          <option value="mercedes">Baby</option>
          <option value="audi">Furnitures</option>
          <option value="audi">Appliances</option>
          <option value="audi">Hardwares</option>

        </select>
       <form class="example" action=" ">
          <input className='outline-none h-12 w-160 mt-1 px-1 py-1 bg-white' type="text" placeholder="Search Luxe.com" name="search"/>
          
      </form>
      <button className='bg-yellow-400  mt-1 px-1 py-1 h-12 w-13' type="submit"><i  class="fa fa-search"></i></button>
       </div>

       <div className='hover:border-2 border-white  m-1 px-2 py-1 '>
        <a href='/Login' className='text-white '>Hello Sign in,</a>
        <a href='/Login' className='text-white font-bold '>Account</a>
       </div>

        <div className='hover:border-2 border-white  m-1 px-2 py-1 '>
          <p className='text-white'>returns &</p>
          <p className='text-white font-bold'>Orders</p>
        </div>
        

     
      <div>
        <button type='submit 'className='font-bold text-white m-2 text-2xl hover:border-2 border-white px-2 py-1' >Cart</button>
      </div>



      </div>
    
    </>
  )
}

export default TopNav

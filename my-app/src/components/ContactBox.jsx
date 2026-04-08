import React from 'react'

function ContactBox () {
  return (
    <>                                                                                                      
    <div className="absolute inset-0 flex items-center justify-center
              bg-[url('/Images/Contact/contact-bg.jpg')]
              bg-center bg-no-repeat bg-cover h-200">
    </div>
        <div className="relative  bg-[url('/Images/Contact/contact-box.jpg')] bg-center bg-no-repeat bg-cover h-180 w-265 top-6 mx-60 my-5 rounded-lg" >
        <h1 className='text-white font-mono p-8 text-6xl font-extrabold'>Feel free to <spam className="text-red-600">Contact</spam> me if you need any Information.</h1>
        <div className="w-full max-w-5xl mx-auto p-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 rounded-xl p-6 shadow-lg">

    {/* Left Info Section */}
    <div className="text-white space-y-4">
      <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>

      <div>
        <p className="font-medium">Name</p>
        <p className="text-gray-300">John Doe</p>
      </div>

      <div>
        <p className="font-medium">Email</p>
        <p className="text-gray-300">john@example.com</p>
      </div>

      <div>
        <p className="font-medium">Contact</p>
        <p className="text-gray-300">+91 98765 43210</p>
      </div>

      <div>
        <p className="font-medium">Address</p>
        <p className="text-gray-300">
          Chennai, Tamil Nadu, India
        </p>
      </div>
    </div>

    {/* Right Form Section */}
    <div className="text-white rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4 ">
        Send Message
      </h2>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium ">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full mt-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium ">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium ">
            Message
          </label>
          <textarea
            rows="4"
            placeholder="Write your message"
            className="w-full mt-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-red-600 text-white py-2 rounded-md font-medium hover:bg-red-700 transition"
        >
          Submit
        </button>
      </form>
    </div>

  </div>
</div>

        </div>
    </>
  )
}

export default ContactBox

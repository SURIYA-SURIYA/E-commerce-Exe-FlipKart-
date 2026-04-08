import React, { useState } from "react";

const SidebarNavbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-row bg-gray-700 ">

    <div className="flex justify-center hover:border border-white text-white font-bold">
      {/* OPEN BUTTON (visible on all screens) */}
      <button
        onClick={() => setOpen(true)}
        className="p-3 flex text-white font-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg"
          fill="none" viewBox="0 0 24 24"
          strokeWidth="1.5" stroke="currentColor"
          className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5" />
        </svg>
        <p className="font-bold text-white font-lg">ALL</p>
      </button>
</div>
      {/* SIDEBAR */}
      <div
        className={`fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50
                    transform transition-transform duration-300
                    ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="p-5 border-b flex justify-between items-center">
          <h2 className="font-semibold text-xl">Menu</h2>

          {/* CLOSE BUTTON */}
          <button
            onClick={() => setOpen(false)}
            className="text-gray-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg"
              fill="none" viewBox="0 0 24 24"
              strokeWidth="1.5" stroke="currentColor"
              className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
          <button className="block w-full text-left p-3 rounded-lg hover:bg-gray-100">
            Dashboard
          </button>
          <button className="block w-full text-left p-3 rounded-lg hover:bg-gray-100">
            Profile
          </button>
          <button className="block w-full text-left p-3 rounded-lg hover:bg-gray-100">
            Orders
          </button>
          <button className="block w-full text-left p-3 rounded-lg hover:bg-gray-100">
            Settings
          </button>
        </nav>
      </div>
    <div className="flex justify-center">
       <a href='/HomeAppliances' className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Home Appliances
        </a>
    </div>
    <div className="flex justify-center">
       <a href="/Eletronics" className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Electronics
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Babys
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Toys
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Home Appliance
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Furniture
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Hardwares
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Home & kichen
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Books
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Computers
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Mobiles
        </a>
    </div>
    <div className="flex justify-center">
       <a className="hover:border border-white text-white p-3 m-1 font-bold text-lg">
           Fashion
        </a>
    </div>
     
    </div>
  );
};

export default SidebarNavbar;

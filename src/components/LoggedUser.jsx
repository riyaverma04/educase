import React from 'react'
import Heading from './Heading'
import { FaCamera } from "react-icons/fa";
import { useSelector } from 'react-redux';


const LoggedUser = () => {
    const selector = useSelector(store=> store.user);
    console.log(selector)
  return (
    <div className='flex flex-col gap-5  bg-gray-200 min-h-screen'>
        <div className=' flex items-center px-5 py-8 h-[30px] bg-white '>
            <Heading heading="Account Settings"/>
        </div>
        <div className='flex flex-col gap-3  bg-gray-200 p-5  border-dotted border-[1px] border-gray-200' >
            <div className='flex gap-3  '>
                <div className='relative w-22 h-22'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgY7GBqjBOauBqY3C7YsONqzjYRTqx4Hy9Tg&s" alt="" srcset=""  className='  w-22 h-22 rounded-full object-cover'/>
                <div className=" absolute w-7 h-7 bg-[#6f42c1] rounded-full flex items-center justify-center cursor-pointer right-0 bottom-0">
                <FaCamera className="text-white text-md" />
                </div>
                </div>
                <div>
                    <p className='text-xl font-bold' >{selector.fullName}</p>
                    <p className='text-xl font-bold'>{selector.email}</p>
                </div>
            </div>
            <div>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur ab voluptate facere alias fugit laborum.</div>
            
        </div>
        <div className='flex flex-col gap-[62vh]'>
                 <div className="border-b border-dotted border-gray-400"></div>
                 <div className=" absolute bottom-[6vh] left-0 w-full border-b border-dotted border-gray-400 "></div>
            </div>
      
    </div>
  )
}

export default LoggedUser

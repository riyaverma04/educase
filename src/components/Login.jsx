import React, { useState } from 'react'
import TextFieldLabel from './TextFieldLabel'
import Button from './Button'
import Heading from './Heading'
import useSubmitHandle from '../hook/useSubmitHandle'

const logInTextFielListArray = [
     {
    label:"Email address",
    isRequire: true,
    name:"email",
    type:"email"
    },
    {
    label: "password",
    isRequire: true,
    name:"password",
    type:"password"
    },
]

const Login = () => {
    const [userData , setUserData] = useState({emai:"",password:""})
    const handleSubmit = useSubmitHandle();
    const handleChange=(e)=>{
        const {name,value} = e.target;
        setUserData((prev)=>({
            ...prev,
            [name] : value
        }))


    }
  return (
    <div className="md:flex md:justify-center md:items-center  ">
   <div className='flex flex-col gap-5 p-6  md:w-5/12 lg:w-3/12'>
    <Heading heading="Signin to your PopX account"/>
    <p className='text-gray-500 leading-snug'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos, ex.</p>
    <form action="" onSubmit={(e)=>{
        e.preventDefault();
        handleSubmit(userData);
    }} className='flex flex-col gap-5'>

         {
             logInTextFielListArray.map(({label,isRequire,name,type})=>{
                return(
                    <div key={name}>
                        <TextFieldLabel isRequire={isRequire} label={label}  onChange={handleChange} name={name} value={userData[name] || ""} type={type}/>
                    </div>
                )
             })   
            }

           <Button buttonText="Login" textColor="text-white" bgColor="bg-[#6E00B3]" type="submit"  />
    </form>
   </div>
   </div>
  )
}

export default Login

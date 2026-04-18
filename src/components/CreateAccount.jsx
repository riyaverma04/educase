import { useState } from 'react';
import React from 'react'
import TextFieldLabel from './TextFieldLabel';
import {
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel
} from '@mui/material';
import Button from './Button';
import useSubmitHandle from '../hook/useSubmitHandle';
import Heading from './Heading';

 const formLabelListArray =[
    {
    label:"Full Name",
    isRequire: true,
    name: "fullName",
    type: "text"
    },
    {
    label:"Phone Number",
    isRequire: true,
    name:"phone",
    type: "number"
    },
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
    {
    label:"Company name",
    isRequire: false,
    name:"company",
    type:"text"
    },


    
    
    
    
    
    ] 
const CreateAccount = () => {
    const [userData, setUserData]= useState({
        fullName: '',
        phone: '',
        email: '',
        password: '',
        company: '',
        isAgency:'',
    })
   const handleSubmit = useSubmitHandle();

    const handleChange = (e)=>{
        const {name, value}= e.target;
        setUserData((prev)=>({
            ...prev,
            [name]:value,
        })
        )



    }


    
   
  return (
    <div className="md:flex md:justify-center md:items-center  ">
    <div className='p-6 gap-5 flex flex-col md:w-5/12 lg:w-3/12'>
       <Heading  heading="Create Your PopX account"/>
        <form action="" onSubmit={(e)=>{
            e.preventDefault();
            handleSubmit(userData)}} className='flex flex-col gap-5'>
            {
             formLabelListArray.map(({label,isRequire,name,type})=>{
                return(
                    <div key={name}>
                        <TextFieldLabel isRequire={isRequire} label={label}  onChange={handleChange} name={name} value={userData[name]} type={type}/>
                    </div>
                )
             })   
            }

 <FormControl required  >
    <FormLabel  
    sx={{
      '& .MuiFormLabel-asterisk': {
        color: 'red', 
      },
      
        color: '#6E00B3', 
      
    }}>Are you an Agency?</FormLabel>

    <RadioGroup
      row
      
      name="isAgency"                 
      value={userData.isAgency}     
      onChange={handleChange}        
    >
      <FormControlLabel
        value="yes"
        control={
          <Radio
            sx={{
              color: 'gray',
              '&.Mui-checked': { color: '#6E00B3' },
            }}
          />
        }
        label="Yes"
      />

      <FormControlLabel
        value="no"
        control={
          <Radio
            sx={{
              color: 'gray',
              '&.Mui-checked': { color: '#6E00B3' },
            }}
          />
        }
        label="No"
      />
    </RadioGroup>
  </FormControl>
  <Button buttonText="Create Account" textColor="text-white" bgColor="bg-[#6E00B3]" type="submit"  />

           
        </form>
      
    </div>
    </div>
  )
}

export default CreateAccount

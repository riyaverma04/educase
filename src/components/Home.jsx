
import { useNavigate } from "react-router-dom";
import Button from './Button'
import Heading from "./Heading";

function Home() {
    const navigate = useNavigate();

  const handleCreateAccount=()=>{
    navigate("/register")

  }
  const handleLogIn=()=>{
    navigate("/login")
    
  }
  

  return(

    <div  className="md:flex md:justify-center md:items-center ">

     
        <div className='min-h-screen  bg-gray-200 flex flex-col px-6  justify-end py-14 gap-5  md:w-5/12'>
         <div> 
            {/* <h1 className='font-bold text-2xl'></h1> */}
         <Heading heading="Welcome to PopX"/>
          <p className='text-gray-500 leading-snug'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique officia ipsum pariatur commodi at accusantium velit repellendus dolorum dolor molestias!</p></div>
         <div className='flex justify-center flex-col items-center gap-3'>
          <Button buttonText="Create Account" bgColor="bg-[#6E00B3] " textColor="text-white" clickHandle={handleCreateAccount}/>
          <Button buttonText="Already Registed? Login" textColor="text-black" bgColor="bg-purple-300" clickHandle={handleLogIn}/>
         </div>
        </div>
     
    </div>
   

  )
}

export default Home

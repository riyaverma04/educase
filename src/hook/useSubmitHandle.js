import React from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addUser } from '../redux/userSlice';

const useSubmitHandle = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (userData) =>{
        
        console.log(userData)
        dispatch(addUser(userData))
        navigate('/user')

    }
  
    return handleSubmit;
}

export default useSubmitHandle

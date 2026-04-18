import React from 'react'
import TextField from '@mui/material/TextField';

const TextFieldLabel = ({ isRequire, label ,type ,...props}) => {
  return (
    <TextField
    {...props}
      fullWidth
      type={type}
      required={isRequire}
      id="outlined-required"
      label={label}
      variant="outlined"
      sx={{
        
        '& .MuiInputLabel-root': {
          color: '#6E00B3',
          fontSize: '16px',
          transform: 'translate(14px, 18px) scale(1)', 
        },

        '& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiFormLabel-filled': {
          transform: 'translate(14px, -9px) scale(0.75)', 
          color: '#6E00B3',
        },

        '& .MuiInputLabel-asterisk': {
          color: 'red',
        },

        '& .MuiOutlinedInput-root': {
          '& fieldset': {
            borderColor: 'gray',
          },
          '&:hover fieldset': {
            borderColor: '#6E00B3',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#6E00B3',
          },

          '& .MuiInputBase-input': {
            fontSize: '18px', 
            padding: '16.5px 14px', 
          },
        },
      }}
    />
  )
}

export default TextFieldLabel
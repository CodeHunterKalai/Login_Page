
import { useState } from 'react'


function SignUp() {


  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] =useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleUserNameChange = (e) => {
     setUserName(e.target.value)
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
  }

  const handlePasswordChange =(e) => {
    setPassword(e.target.value)
  }

  const handleShowPassword = () =>{
    setShowPassword(!showPassword)
  }

  const handleSignIn =()=> {
    if( userName == 'Logesh' && email == 'demo123@gmail.com' && password == 'demo123@'){
      setMessage ('Successfully Loggedin !.')
    }
    else{
      setMessage('Inavalid Username or Password !.')
    }
      
  }
  return (
    <>
    <div className="container">
      
      <div className="login-page">

        <form action="submit" 
        method="post"
        className='login-form border border-1 rounded-3 p-5'>
          <h1
          className='text-center'>👋 Hi Learner</h1>
          <p
          className='text-center text-secondary'>
            Welcome back! Please enter your details.</p>

            <div className="user-input-details text-center mt-5">

               <input type="text"
               placeholder='User Name'
               id='username'
               className='input-box rounded-2 border mb-3'
               required
               onChange={handleUserNameChange} /> 

            <input type="email"
                   placeholder='Enter email'
                   id='email'
                   className='input-box rounded-2 border mb-3'
                   required
                   onChange={handleEmailChange} /> <br />

            <input type={showPassword ? 'text' : 'password'}
                    placeholder='Enter password'
                    id='password'
                    className='input-box rounded-2 border mb-3 '
                    onChange={handlePasswordChange} 
                    required/>  

              <input type={showPassword ? 'text' : 'password'}
                    placeholder='Enter Confirm Password'
                    id='password'
                    className='input-box rounded-2 border '
                    onChange={handlePasswordChange} 
                    required/>    

          </div> 

          <div className="form-check text-center mt-3">

            <input type="checkbox" 
               className='checkbox text-center'
               onChange={handleShowPassword}/> 
               <p className='show-pass'>Show Password</p>

               <a href="#"
                className='forgot-link'>Forget Password?
              </a>

          </div>

          {/* Sign in button */}

          <div className="sign-in-btn text-center">
          <button type='button'
          className='btn btn-primary mt-4 mb-3'
          onClick={handleSignIn}
            >Sign In</button>
          </div>  <hr />

          <p 
          className='text-center text-secondary'>Or sign in with
          </p>

          <div className="social-login text-center">

            <a href="#">
              <i className="ms-4 fa-brands fa-apple"></i>
            </a>
            <a href="#">
              <i className="ms-4 fa-brands fa-google"></i>
            </a>
            <a href="#">
              <i className="ms-4 fa-brands fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="ms-4 fa-brands fa-x-twitter"></i>
            </a>
          </div>

          <p
          className='text-center mt-3'>Already have an account? 
          <a href=""className='ms-2'>Sign In</a>
          </p>

          {message && <p
           className='text-center text-success border border-success bg-light p-2 rounded-3'>
          {message}</p>}
        </form>
      </div>
    </div>
    </>
  )
}

export default SignUp;

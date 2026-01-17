import React from 'react'
import Header from '../../components/Header/Header'
import FloatingInput from '../../components/FloatingInput/FloatingInput'
import ThemeButton from '../../components/ThemeButton/ThemeButton'

const Login = () => {
  return (
    <div>
      <Header heading={'Login Page'} />
      <main>
        <div className="container">
            <div className="forms">
                <div className="signup-form">
                    <h2>Login Form</h2>
                    <div className="single-field">
                        <FloatingInput inputType={'email'} label={'Enter Email Address'} />
                    </div>
                    <div className="single-field">
                        <FloatingInput inputType={'password'} label={'Enter Password'} />
                    </div>
                    <div className="btnWrapper">
                        <ThemeButton title={'Login'} />
                        <ThemeButton title={'Cancel'} primary={false} />
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  )
}

export default Login

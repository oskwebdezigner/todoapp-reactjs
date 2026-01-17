import React from 'react'
import Header from '../../components/Header/Header'
import FloatingInput from '../../components/FloatingInput/FloatingInput'
import ThemeButton from '../../components/ThemeButton/ThemeButton'

const Signup = () => {
  return (
    <div>
      <Header heading={'Signup Page'} />
      <main>
        <div className="container">
            <div className="forms">
                <div className="signup-form">
                    <h2>Signup Form</h2>
                    <div className="single-field">
                        <FloatingInput inputType={'text'} label={'Enter Your Name'} />
                    </div>
                    <div className="single-field">
                        <FloatingInput inputType={'email'} label={'Enter Email Address'} />
                    </div>
                    <div className="single-field">
                        <FloatingInput inputType={'tel'} label={'Enter Phone Number'} />
                    </div>
                    <div className="single-field">
                        <FloatingInput inputType={'password'} label={'Enter Password'} />
                    </div>
                    <div className="btnWrapper">
                        <ThemeButton title={'Signup'} />
                        <ThemeButton title={'Cancel'} primary={false} />
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  )
}

export default Signup
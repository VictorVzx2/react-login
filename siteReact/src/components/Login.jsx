import React from 'react'

const Login = () => {
  
  return (
    <div className='container'>
        <h1>Registrar-se</h1>
        <form id="formid">
            <div className="input-box">
              <input type="text" placeholder='Seu nome aqui' required/>
            </div>
            <div className="input-box">
              <input type="email" placeholder='Seu email aqui' required/>
            </div>
            <div className='input-box'>
              <input type="password" id='senha' placeholder='Sua senha forte' required/>
            </div>
            <div className='input-box'>
              <input type="password" id='senha2' placeholder='Confirme sua senha' required/>
            </div>
            <button type='submit'>Registrar-se</button>
            <p>Já possui uma conta? <a href="#">Login</a></p>
        </form>
    </div>
  )
}

export default Login
import Create_account from './Create_account'
import './createaccount.css'

export default function Login() {
  return (
    <>
    <div className='containeraccount'>
        <div className='login-form'>
            <h1>Login</h1>
            <hr />
            <h2>Username</h2>
            <input type="text" placeholder="Enter your username" />
            <h2>Password</h2>
            <input type="text" placeholder="Enter a password" />
            <a href="/"><button>Login</button></a>
            <h2>Don't have an account?</h2>
            <a href="/Create"><button className='btn-cre-acc' onClick={Create_account}>Create your account</button></a>
        </div>
    </div>
    </>
  )
}
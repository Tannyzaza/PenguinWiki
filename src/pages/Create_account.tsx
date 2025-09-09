import './createaccount.css'

export default function Create_account() {
  return (
    <>
    <div className='containeraccount'>
        <div className='login-form'>
            <h1>Create Account</h1>
            <hr />
            <h2>Username</h2>
            <input type="text" placeholder="Enter your username" />
            <p>Your username is public and cannot be made private later.</p>
            <h2>Password</h2>
            <input type="text" placeholder="Enter a password" />
            <p>It is recommended to use a unique password that you are not using on any other website.</p>
            <h2>Confirm password</h2>
            <input type="text" placeholder="Enter password again" />
            <a href="/"><button>Create your account</button></a>
        </div>
        <div className='num-show'>
            <h3>Penguin House is made by people like you.</h3>
            <h4>1,304,421,152</h4>
            <p>edits</p>
            <h4>7,524</h4>
            <p>pages</p>
            <h4>201,532</h4>
            <p>recent contributors</p>
        </div>
    </div>
    </>
  )
}
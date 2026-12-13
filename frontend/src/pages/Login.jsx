function Login () {
  return(
    <>
      <div className="flex items-center">
        <div>
          <h2>First Time Here?</h2>
          <Link to='/login'>SIGN UP</Link>
        </div>
        <div>
          <h2>Login To Your Account</h2>
          <form>
            <input type="email" name="email" placeholder="email" />
            <input type="password" name="password" placeholder="password" />
            <button type="submit">SIGN IN</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login;
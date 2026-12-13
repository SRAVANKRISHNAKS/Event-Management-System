function Register () {
  return (
    <>
      <div className="flex items-center">
        <div>
          <h2>Welcome Back!</h2>
          <Link to='/login'>SIGN IN</Link>
        </div>
        <div>
          <h2>Create Your Account</h2>
          <form>
            <input type="text" name="name" placeholder="name" />
            <input type="email" name="email" placeholder="email" />
            <input type="password" name="password" placeholder="password" />
            <button type="submit">SIGN UP</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Register;
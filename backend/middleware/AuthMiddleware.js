import jwt from 'jsonwebtoken';

const protect = (req, res,next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
    try {
      const decoded = jwt.verify(
        token,
        process.env.SECRET
      );
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({
        message: error.message
      })
    }
  } else {
    return res.status(401).json({
      message: error.message
    })
  }
}

export default protect;
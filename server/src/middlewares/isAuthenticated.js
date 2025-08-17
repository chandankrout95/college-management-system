import jwt from "jsonwebtoken"

const isAuthenticated = (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthorized: No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if(!decoded){
      return res.status(401).json({ success: false, message: "Invalid" });
    }
    req.id = decoded.id; 
    req.role = decoded.role;
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: "Invalid or expired token" });
  }
};

export default isAuthenticated

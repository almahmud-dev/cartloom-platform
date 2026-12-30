const jwt = require("jsonwebtoken");
const User = require("../modules/users/user.model");

const auth = async (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ success: false, message: "Login koro" });
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
  } catch {
    return res.status(401).json({ success: false, message: "Token invalid" });
  }

  const user = await User.findById(payload.id);

  if (!user || !user.isActive || user.tokenVersion !== payload.v) {
    return res.status(401).json({ success: false, message: "Login koro" });
  }

  req.user = user;
  next();
};

module.exports = auth;

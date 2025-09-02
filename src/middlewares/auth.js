import { v4 as uuidV4 } from "uuid";
import { getUser } from "../utils/auth.js";

export const isLoggedIn = (req, res, next) => {
  const userId = req.cookies?.session_id;
  if (!userId) return res.redirect("/user/login");

  const user = getUser(userId);

  if (!user) return res.redirect("/user/login");
  //   console.log("user from the isLoggedIn function:", user);
  req.user = user;
  next();
};

export const isRole = (roles = []) => {
  return function (req, res, next) {
    // console.log(req.user);
    if (!req.user) return res.status(403).redirect("/user/login");

    if (!roles.includes(req.user.role)) return res.end("Unauthorized");

    next();
  };
};

// export const isAdmin = (req, res, next) => {
//   console.log(req.user);
//   if (req.user?.role !== "admin") {
//     return res.status(403).redirect("/user/login");
//   }
//   next();
// };

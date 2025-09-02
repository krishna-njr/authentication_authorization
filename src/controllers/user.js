import User from "../models/user.js";
import { v4 as uuidV4 } from "uuid";
import { getUser, setUser } from "../utils/auth.js";

export const handleUserSignup = async (req, res) => {
  const { username, email, password, role } = req.body;
  console.log(req.body);
  console.log(req.file);

  await User.create({ username, email, password, role });
  //   console.log(username, email, password);
  res.status(200).redirect("/user/all");
};

export const handleUserLogin = async (req, res) => {
  const { email, password } = req.body;
  //   console.log(email, password);

  const isUser = await User.findOne({ email, password });
  if (!isUser) {
    return res.status(401).redirect("/user/login");
  }
  //   const uuid = uuidV4();
  //   setUser(isUser, uuid);
  const token = setUser(isUser);
  const user = getUser(token);
  res.cookie("session_id", token, { httpOnly: true, secure: true });
  // res.cookie("session_id", uuid);
  return res.status(200).redirect("/user/all");
};

import jwt from "jsonwebtoken";

const userMappedToCookie = new Map();

export const setUser = (user) => {
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );

  return token;
  //   userMappedToCookie.set(uuid, { user, token });
};

export const getUser = (token) => {
  if (!token) return null;
  return jwt.verify(token, process.env.JWT_SECRET);
  //   return userMappedToCookie.get(uuid);
};

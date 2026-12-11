export const DB_NAME = "examDB";

export const options = {
  httpOnly: true,
  secure: process.env.COOKIE_SECURE === "true",
  sameSite: process.env.COOKIE_SAME_SITE || "strict",
  path: "/",
};

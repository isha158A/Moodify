import crypto from "crypto";

const SALT = "netflix_secret_salt";

export const hashPassword = (plainPassword) => {
  return crypto
    .createHash("sha256")
    .update(plainPassword + SALT)
    .digest("hex");
};

export const comparePassword = (plainPassword, storedHash) => {
  const hash = crypto
    .createHash("sha256")
    .update(plainPassword + SALT)
    .digest("hex");

  return hash === storedHash;
};
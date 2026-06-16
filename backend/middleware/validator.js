const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateSignup = ({ firstName, lastName, email, password }) => {
  const errors = [];

  if (!firstName || firstName.trim().length < 2)
    errors.push("First name must be at least 2 characters.");

  if (!lastName || lastName.trim().length < 2)
    errors.push("Last name must be at least 2 characters.");

  if (!email || !isValidEmail(email))
    errors.push("Valid email required.");

  if (!password || password.length < 6)
    errors.push("Password must be at least 6 characters.");

  return errors;
};

export const validateSignin = ({ email, password }) => {
  const errors = [];

  if (!email) errors.push("Email required.");
  if (!password) errors.push("Password required.");

  return errors;
};
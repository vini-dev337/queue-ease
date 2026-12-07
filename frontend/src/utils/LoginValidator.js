import validator from "validator";

const LoginValidator = (email, password) => {
  const errors = {};

  if (!validator.isEmail(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (validator.isEmpty(password)) {
    errors.password = "Please enter your password";
  }

  return errors;
};

export default LoginValidator;
import validator from "validator";

const SignupValidator = (name, email, password) => {
  const errors = {};

  // Name validation
  if (validator.isEmpty(name.trim())) {
    errors.name = "Please enter your name";
  }

  // Email validation
  if (!validator.isEmail(email)) {
    errors.email = "Please enter a valid email address";
  }

  // Password validation
  if (validator.isEmpty(password)) {
    errors.password = "Please enter your password";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }



  return errors;
};

export default SignupValidator;
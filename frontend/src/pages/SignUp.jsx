import { useState } from "react";
import { Link , useNavigate } from "react-router";
import FormInput from "../components/FormInput";
import api from "../api/axios";
import SignupValidator from "../utils/SignupValidator";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [signupError, setSignupError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = SignupValidator(name, email, password);

    setErrors(validationErrors);
    setSignupError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      if (response.data.success) {
        navigate("/");
      }

    } catch (error) {
      setSignupError(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <div className="flex min-h-dvh w-full items-center justify-center p-4 pb-32">
      <div className="w-full max-w-120 rounded-md border border-gray-200 bg-white shadow-xl">
        <h1 className="p-5 pl-6 pt-8 text-[24px] font-extrabold">
          Create your account
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="w-full space-y-6 p-4">
            <div>
              <FormInput
                label="Name"
                id="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: "" }));
                }}
                placeholder="Enter your name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <FormInput
                label="Email"
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: "" }));
                }}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div>
              <FormInput
                label="Password"
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                }}
                placeholder="Create a password"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-6 p-4">
            {signupError && (
              <p className="font-bold text-red-500">{signupError}</p>
            )}

            <button
              type="submit"
              className="h-10 w-full rounded-md bg-blue-500 font-bold text-white"
            >
              Sign up
            </button>

            <div className="text-center">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="font-bold text-blue-500">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;

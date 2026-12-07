import { useState } from "react";
import FormInput from "../components/FormInput";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router";
import LoginValidator from "../utils/LoginValidator";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const { setIsLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation
    const validationErrors = LoginValidator(email, password);

    setErrors(validationErrors);
    setLoginError("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      if (response.data.success) {
        setIsLoggedIn(true);
        navigate("/");
      }

    } catch (error) { // backend error
      setLoginError(
        error.response?.data?.message || "Invalid email or password"
      );
    }
  };

  return (
    <div className="flex min-h-dvh w-full items-center justify-center p-4 pb-32">
      <div className="w-full max-w-120 rounded-md border border-gray-200 bg-white shadow-xl">
        <h1 className="p-5 pl-6 pt-8 text-[24px] font-extrabold">
          Welcome back
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="w-full space-y-8 p-4">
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
                <p className="mt-1 text-sm text-red-500">
                  {errors.email}
                </p>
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
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-6 p-4">
            <div className="pr-4 text-right font-semibold text-blue-500">
              <Link to="/forgotpassword">Forgot password?</Link>
            </div>

            {loginError && (
              <p className="font-bold text-red-500">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="h-10 w-full rounded-md bg-blue-500 font-bold text-white"
            >
              Log in
            </button>

            <div className="text-center">
              <p>
                Don't have an account?{" "}
                <Link to="/signup" className="font-bold text-blue-500">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

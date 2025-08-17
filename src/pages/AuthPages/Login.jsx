import { useForm } from "react-hook-form";
import { useState } from "react";
import Lottie from "lottie-react";
import loginAnimation from "../../assets/login.json";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../Hooks/useAuth";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";
import useAxiosInstance from "../../Hooks/useAxiosInstance";

const Login = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const { singIn, googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("");
  const axiosInstance = useAxiosInstance();

  // Test Credentials
  const roleCredentials = {
    user: { email: "pro@user.com", password: "HHhh22" },
    
    member: { email: "coffee@khor.com", password: "HHhh22" },
    admin: { email: "bilai@miya.com", password: "HHhh22" },
  };

  // When recruiter selects role, auto-fill the credentials
  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setValue("email", roleCredentials[selectedRole].email);
    setValue("password", roleCredentials[selectedRole].password);
  };

  const onSubmit = (data) => {
    const { email, password } = data;
    singIn(email, password)
      .then(async (res) => {
        const email = res.user.email;
        const lastLogin = { lastLogin: res.user.metadata.lastSignInTime };

        await axiosInstance.patch(`/users?email=${email}`, lastLogin);

        Swal.fire({
          position: "center",
          icon: "success",
          title: "Login Successful",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(async (res) => {
        const email = res.user.email;
        const lastLogin = { lastLogin: res.user.metadata.lastSignInTime };

        await axiosInstance.patch(`/users?email=${email}`, lastLogin);

        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Sign up with Google successful",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-[90vh] bg-base-100 flex items-center justify-center px-4 py-12">
      <div className="flex flex-col md:flex-row items-center gap-10 max-w-7xl w-full">
        {/* Left: Form */}
        <div className="md:w-1/2 w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-blue-600">Login</h2>

          {/* Role Selector */}
          <div className="flex justify-center gap-6 mb-6">
            {["user", "member", "admin"].map((r) => (
              <label
                key={r}
                className={`cursor-pointer flex items-center gap-2 px-3 py-2 border rounded-lg ${
                  role === r ? "bg-secondary" : "border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={r}
                  checked={role === r}
                  onChange={() => handleRoleChange(r)}
                  className="radio radio-primary"
                />
                <span className="capitalize">{r}</span>
              </label>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 bg-base-200 p-6 rounded-lg shadow-lg"
          >
            {/* Email */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="email@example.com"
                {...register("email", { required: "Email is required" })}
                className="input input-bordered w-full"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password with toggle */}
            <div className="form-control w-full relative">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="******"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Must be at least 6 characters",
                  },
                })}
                className="input input-bordered w-full pr-10"
              />
              <div
                className="absolute right-3 top-[54%] transform -translate-y-1 cursor-pointer text-xl text-gray-600 z-10"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button className="btn btn-primary w-full mt-2">
              Login  {role&& 'as '+  role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          </form>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            className="btn bg-white w-full mt-4 text-black border-[#e5e5e5] shadow-2xl"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Login with Google
          </button>

          {/* Register link */}
          <p className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:underline">
              Register here
            </Link>
          </p>

          {/* Forgot Password */}
          <p className="mt-2 text-center text-sm">
            <button type="button" className="text-blue-600 hover:underline">
              Forgot Password?
            </button>
          </p>
        </div>

        {/* Right: Lottie */}
        <div className="md:w-1/2 w-full flex justify-center">
          <div className="w-full max-w-xs md:max-w-md">
            <Lottie animationData={loginAnimation} loop={true} />
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;

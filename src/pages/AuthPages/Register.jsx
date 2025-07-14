import { useForm } from "react-hook-form";
import { useState } from "react";
import Lottie from "lottie-react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import registerAnimation from "../../assets/register.json"; // ✅ your path
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../Hooks/useAuth"
import useAxiosInstance from "../../Hooks/useAxiosInstance"
import { updateProfile } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import Swal from "sweetalert2";


const Register = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const [preview, setPreview] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [imageUrl, setImageUrl] = useState('')
    const { createAccount, googleLogin } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    const axiosInstance = useAxiosInstance()




    const onSubmit = async (data) => {

        const { email, password, name } = data


        createAccount(email, password)
            .then(res => {

                //userInfo
                const userData = {
                    email,
                    name,
                    imageUrl,
                    role: 'user',
                    lastLogin: res.user.metadata.lastSignInTime
                }
                //save user name and photo
                updateProfile(auth.currentUser, {
                    displayName: name,
                    photoURL: imageUrl
                }).then(async (res) => {

                    const result = await axiosInstance.post('/users', userData)
                    console.log(result.data)

                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "sing up with google successful",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }).catch(error => {
                    console.log(error)
                })
                navigate(`${location.state ? location.state : "/"}`)
            })
            .catch(error => {
                toast.error(error.message)
            })

        if (data.photo && data.photo[0]) {
            const file = data.photo[0];
            setPreview(URL.createObjectURL(file));
        }


    };

    //google sing up
    const handleGoogleLogin = () => {
        console.log('clicked')
        return googleLogin()
            .then(async (res) => {
                console.log(res)
                //userInfo
                const userData = {
                    name: res.user.displayName,
                    email: res.user.email,
                    imageUrl: res.user.photoURL,
                    role: 'user',
                    lastLogin: res.user.metadata.lastSignInTime
                }


                const result = await axiosInstance.post('/users', userData)
                console.log(result.data)
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "sing up with google successful",
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate(`${location.state ? location.state : "/"}`)
            })
            .catch(error => {
                console.log(error)
                toast.error(error.message)
            })
    }

    //upload photo to imgbb
    const handleSubmitPhoto = async (e) => {
        const img = e.target.files[0]
        const formData = new FormData();
        formData.append("image", img)
        const res = await axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_SECRET}`, formData)
        setImageUrl(res.data.data.display_url)
    }

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center px-4 py-12">
            <div className="flex flex-col md:flex-row items-center gap-10 max-w-7xl w-full">

                {/* Left: Form */}
                <div className="md:w-1/2 w-full">
                    <h2 className="text-3xl font-bold mb-6 text-blue-600">Register</h2>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4 bg-base-200 p-6 rounded-lg shadow-lg"
                    >
                        {/* Name */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Name</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Your name"
                                {...register("name", { required: "Name is required" })}
                                className="input input-bordered w-full"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Photo */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text">Photo (optional)</span>
                            </label>
                            <input
                                type="file"
                                accept="image/*"

                                onChange={handleSubmitPhoto}
                                className="file-input file-input-bordered w-full"
                            />
                            {preview && (
                                <img
                                    src={preview}
                                    alt="preview"
                                    className="w-16 h-16 mt-2 rounded-full object-cover"
                                />
                            )}
                        </div>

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
                                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="form-control w-full relative">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="******"
                                {...register("password", {
                                    required: "Password is required",
                                    pattern: {
                                        value: /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/,
                                        message:
                                            "Must have an uppercase, a lowercase, and at least 6 characters",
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
                                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                            )}
                        </div>
                        {/* Submit */}
                        <button className="btn btn-primary w-full mt-2">Register</button>
                    </form>
                    <button onClick={handleGoogleLogin} className="btn bg-white w-full mt-4 text-black border-[#e5e5e5] shadow-2xl">
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Register with Google
                    </button>

                    {/* Register link */}
                    <p className="mt-4 text-center text-sm">
                        already have an account?{" "}
                        <Link to="/login" className="text-blue-600 hover:underline">
                            Login
                        </Link>
                    </p>
                </div>

                {/* Right: Lottie */}
                <div className="md:w-1/2 w-full flex justify-center">
                    <div className="w-full max-w-xs md:max-w-md">
                        <Lottie animationData={registerAnimation} loop={true} />
                    </div>
                </div>
            </div>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default Register;

import { Link, NavLink } from "react-router-dom";

import { FaUserCircle } from "react-icons/fa";
import logo from '../../assets/dream-home-logo.png'
import useAuth from "../../Hooks/useAuth";
import { toast} from "react-toastify";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
    const { user, logOut } = useAuth()



    const handleLogout = async () => {
        try {
            await logOut().then(() => {
                    toast.success('Logout Successful')
                }).catch(error => {
                    console.log(error)
                });
        } catch (err) {
            console.error(err.message);
        }
    };

    const navLinks = (
        <>
            <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive ? "text-blue-600 font-semibold" : "hover:text-blue-500"
                }
            >
                Home
            </NavLink>
            <NavLink
                to="/apartment"
                className={({ isActive }) =>
                    isActive ? "text-blue-600 font-semibold" : "hover:text-blue-500"
                }
            >
                Apartment
            </NavLink>
        </>
    );

    return (
        <div className="bg-base-100 shadow-md px-4 md:px-10 fixed top-0 left-0 w-full z-50">
            <div className="navbar max-w-7xl mx-auto">
                {/* Left: Logo */}

                <div className="flex-1">
                    <Link to="/" className="text-xl font-bold text-blue-700">
                        <img className="w-[200px]" src={logo} alt="" />
                    </Link>
                </div>

                {/* Middle: Nav Links */}
                <div className="hidden md:flex flex-1 gap-6 mx-auto">{navLinks}</div>

                {/* Right: Auth buttons */}
                <div className="mx-6">
                    <ThemeToggle></ThemeToggle>
                </div>
                <div className="flex-none">
                    {!user ? (
                        <Link to="/login">
                            <button className="btn btn-outline btn-sm">Login</button>
                        </Link>
                    ) : (
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full">
                                    {user?.photoURL ? (
                                        <img src={user?.photoURL} alt="profile" />
                                    ) : (
                                        <FaUserCircle className="w-8 h-8" />
                                    )}
                                </div>
                            </div>
                            <ul
                                tabIndex={0}
                                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
                            >
                                <li>
                                    <span className="text-sm font-semibold" >{user?.displayName || "User"}</span>
                                </li>
                                <li>
                                    <Link to="/dashboard">Dashboard</Link>
                                </li>
                                <li>
                                    <button onClick={handleLogout}>Logout</button>
                                </li>
                            </ul>
                        </div>
                    )}
                </div>

                {/* Mobile Menu */}
                <div className="md:hidden dropdown dropdown-end ml-2">
                    <div tabIndex={1} role="button" className="btn btn-ghost btn-circle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={1}
                        className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
                    >
                        {navLinks}
                    </ul>
                </div>
            </div>
            
        </div>

    );
};

export default Navbar;

import { NavLink } from "react-router";
import UserMenu from "./userAccount";
import { Badge, Avatar } from "antd"
import { Bell } from "lucide-react";

const Navbar = () => {
    const url = 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg'
    return (
        <nav className="w-full  sticky top-0 z-50 
        rounded-2xl border border-white/40 bg-transparent  shadow-lg shadow-slate-900/5 backdrop-blur-md
        bg-blur" onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex h-16  items-center justify-between px-6">

                {/* Left */}
                <div className="flex-1">
                    <NavLink
                        to="/main"
                        className="text-2xl font-bold text-blue-600"
                    >
                        Dewas-Truck
                    </NavLink>
                </div>

                {/* Center */}

                <div className="flex flex-1 justify-center hidden lg:flex">
                    <div className="flex items-center gap-8">
                        <NavLink
                            to="/main"
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? "text-blue-700 font-medium border-b-2 border-blue-700 pb-2"
                                    : "text-black font-medium border-b-2 border-transparent pb-2 transition hover:text-blue-700 "
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/main/vehicles"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-blue-700 font-medium  border-b-2 border-blue-700 pb-2"
                                    : "text-black font-medium border-b-2 border-transparent pb-2 transition hover:text-blue-700 "
                            }

                        >
                            Vehicles
                        </NavLink>

                        <NavLink
                            to="/main/routes"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-blue-700 font-medium border-b-2 border-blue-700 pb-2"
                                    : "text-black font-medium border-b-2 border-transparent pb-2 transition hover:text-blue-700 "
                            }
                        >
                            Routes
                        </NavLink>

                        <NavLink
                            to="/main/drivers"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-blue-700 font-medium border-b-2 border-blue-700 pb-2"
                                    : "text-black font-medium border-b-2 border-transparent pb-2 transition hover:text-blue-700 "
                            }
                        >
                            Drivers
                        </NavLink>

                        <NavLink
                            to="/main/trip"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-blue-700 font-medium border-b-2 border-blue-700 pb-2"
                                    : "text-black font-medium border-b-2 border-transparent pb-2 transition hover:text-blue-700 "
                            }
                        >
                            Trip
                        </NavLink>



                    </div>
                </div>

                {/* Right */}
                <div className="flex flex-1 justify-end items-center text-base gap-x-2 ">
                    <UserMenu size={22} />

                    <Badge count={0}>
                        <Avatar
                            style={{ backgroundColor: '#fde3cf', color: '#f56a00' }}
                            shape="circle"
                            size="small"
                            icon={<Bell size={19} />}
                        />

                    </Badge>

                </div>

            </div>
        </nav>
    );
};

export default Navbar;
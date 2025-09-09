import { HamburgerMenu } from "./HamburgerMenu";
import { FiSearch } from "react-icons/fi";

export default function Navbar() {
  return (
    <div className="flex items-center p-1 bg-white shadow-md px-4">

      <div>
        <HamburgerMenu />
      </div>

      <div className="flex items-center flex-2 gap-4"></div>
      <div className="flex items-center gap-4 m-2 ">

       {/* โค้ดSearch */}
      <div className="relative gap-4">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <FiSearch />
          </span>
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-3 py-1 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"/>
      </div>

      <div className="flex items-center gap-2">
          <div className="font-semibold pl-2 cursor-pointer"><a href="/Create">Create Account</a></div>
          <div className="font-semibold p-2 cursor-pointer"><a href="/Login">Login</a></div>
      </div>

      </div>

    </div>
  );
}
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import logo from "../assets/logo.png"

const Navbar = () => {
  const user = useSelector((store) => store.user);
  const [showDropdown, setShowDropdown] = useState(false);
  const [search, setSearch] = useState("");
  const [suggestion, setSuggestion] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await axios.post(
        BASE_URL + "/auth/logout",
        {},
        { withCredentials: true },
      );
      dispatch(clearUser());
      navigate("/login");
      setShowDropdown(false);
    } catch (error) {}
  };

  const searchThem = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/profile/search",
        { name: search },
        { withCredentials: true },
      );
      console.log(res.data.user);
      setSuggestion(res.data.user || res.data.data || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    if (search.trim().length === 0) {
      setSuggestion([])
      return;
    }
    const timer = setTimeout(() => {
    searchThem();
  }, 500);

  return () => {
    clearTimeout(timer);
  };
  }, [search]);

  return (
    <nav className="flex w-full relative items-center justify-between bg-[#e2b018] px-6 py-3 md:px-12">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <span><img className="h-10" src={logo} alt="" /></span>
        <Link to="/" className="text-sm font-bold leading-tight">
Tincher
        </Link>
      </div>

      {/* Right Section */}
      {user && (
        <div className="flex items-center gap-4">
          {/* Search */}
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setShowSuggestion(true)}
            onBlur={()=>setShowSuggestion(false)}
            className="w-32 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300 md:w-48"
          />
          {showSuggestion && suggestion.length > 0 && (
            <div className="absolute bg-red-900 top-17 right-74 w-[200px]">
              {suggestion.map((i) => (
                <li className="flex gap-4">
                  <img
                    className="h-10 w-10 border rounded-full "
                    src={i.photoUrl}
                    alt=""
                  />
                  <h1>
                    {i.fName} {i.lName}
                  </h1>
                </li>
              ))}
            </div>
          )}
          <button
            className="border rounded-full text-sm px-2 py-1"
            onClick={()=>navigate(`/search?name=${search}`)}
          >
            Search
          </button>

          <h1 className="hidden sm:block">Welcome, {user.fName}</h1>

          {/* Profile Dropdown */}
          <div
            className="relative"
            // onMouseEnter={() => setShowDropdown(true)}
            // onMouseLeave={() => setShowDropdown(false)}
          >
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="h-10 w-10 overflow-hidden rounded-full border-2 border-white transition hover:ring-2 hover:ring-gray-300"
            >
              <img
                src={user.photoUrl}
                alt="User Profile"
                className="h-full w-full object-cover"
              />
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute right-0 top-12 z-50 w-40 rounded-xl bg-white py-2 shadow-xl border border-gray-100">
                {/* Profile */}
                <Link to="/profile">
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                    }}
                    className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-100"
                  >
                    My Profile
                  </button>
                </Link>
                <Link to="/connection">
                  <button
                    onClick={() => setShowDropdown(false)}
                    className="w-full px-4 py-3 text-left text-sm  hover:bg-red-50"
                  >
                    Connections
                  </button>
                </Link>
                <Link to="/request">
                  <button
                    onClick={() => setShowDropdown(false)}
                    className="w-full px-4 py-3 text-left text-sm  hover:bg-red-50"
                  >
                    Requests
                  </button>
                </Link>
                <Link to="/premium">
                  <button
                    onClick={() => setShowDropdown(false)}
                    className="w-full px-4 py-3 text-left text-sm  hover:bg-red-50"
                  >
                    Premium
                  </button>
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

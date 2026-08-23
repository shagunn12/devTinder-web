import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  const handleLogout = async () => {
    try {
      await axios.post(
        BASE_URL + "/logout",
        {},
        {
          withCredentials: true,
        },
      );

      dispatch(removeUser());
      navigate("/login");
    } catch (err) {
      console.log(err);
      navigate("/error");
    }
  };

  return (
    <div className="navbar bg-gray-900 text-white shadow-sm">
      <div className="my-2 mx-1.5">
        <img
          className="size-14 rounded-lg ml-2"
          src="https://static.vecteezy.com/system/resources/previews/028/711/707/non_2x/user-exchange-glyph-icon-two-people-or-replacement-person-in-connect-arrow-communication-circle-trade-personnel-change-staff-updating-logo-illustration-design-on-white-background-eps-10-vector.jpg"
        ></img>
      </div>
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-2xl font-bold tracking-wide">
          DevTinder
        </Link>
      </div>
      {user && (
        <div className="flex gap-2 mx-4">
          <h2 className="m-1.5">Welcome {user.firstName} ❤️</h2>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img alt="user photo" src={user.photoUrl} />
              </div>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/profile/view">Profile</Link>
              </li>

              <li>
                <Link to="/connections">Connections</Link>
              </li>

              <li>
                <Link to="/requests">Requests</Link>
              </li>

              <li>
                <Link to="/premium">Premium</Link>
              </li>

              <li>
                <button onClick={handleLogout}>Logout</button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;

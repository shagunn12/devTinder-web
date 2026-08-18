import axios from "axios";
import { useDispatch } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user, showActions = true }) => {
  const dispatch = useDispatch();

  if (!user) return null;

  const handleSendRequest = async (status) => {
    try {
      await axios.post(
        `${BASE_URL}/connection/request/send/${status}/${user._id}`,
        {},
        {
          withCredentials: true,
        },
      );

      dispatch(removeUserFromFeed(user._id));
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div className="card bg-gray-900 w-[400px] shadow-xl overflow-hidden">
      <figure className="h-[400px]">
        <img
          src={user.photoUrl}
          alt="User"
          className="w-full h-full object-cover"
        />
      </figure>

      <div className="card-body text-white p-6">
        <h2 className="text-2xl font-bold tracking-tight">
          {user.firstName} {user.lastName}
        </h2>

        <p className="text-sm text-gray-400">
          {user.age}
          {user.gender && ` • ${user.gender}`}
        </p>

        <div className="mt-2">
          <p className="text-sm font-semibold text-indigo-400 mb-1">About</p>

          <p className="text-gray-300 leading-relaxed">{user.about}</p>
        </div>

        {showActions && (
          <div className="flex justify-center gap-10 mt-5">
            <button
              className="btn btn-circle btn-lg btn-error"
              onClick={() => handleSendRequest("ignored")}
            >
              ✕
            </button>

            <button
              className="btn btn-circle btn-lg btn-success"
              onClick={() => handleSendRequest("interested")}
            >
              ♥
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCard;

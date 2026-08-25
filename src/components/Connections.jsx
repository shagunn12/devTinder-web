import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const dispatch = useDispatch();

  const connections = useSelector((store) => store.connections);

  const getConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

      console.log(res);

      dispatch(addConnections(res.data.data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getConnections();
  }, []);

  if (!connections) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  if (connections.length === 0) {
    return <h2 className="text-center mt-10">No connections found</h2>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center mb-6">Connections</h1>

      {connections.map((user) => (
        <div
          key={user._id}
          className="bg-gray-900 hover:bg-gray-900/60 text-white rounded-xl mb-4 overflow-hidden flex items-center gap-4 p-4 cursor-pointer transition"
        >
          <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 bg-gray-700">
            <img
              src={user.photoUrl}
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              {user.firstName} {user.lastName}
            </h2>

            <p className="text-gray-400">{user.about}</p>

            <Link to={`/connection-profile/${user._id}`}>
              <p className="text-blue-400 text-sm mt-1">View profile</p>
            </Link>
          </div>

          <Link to={"/chat/" + user._id} className="ml-auto">
            <button className="mr-4 px-4 py-2 text-[85%] rounded-lg font-semibold bg-blue-600 hover:bg-blue-600/80 cursor-pointer transition">
              Send Message
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Connections;

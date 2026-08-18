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
      if (connections) return;

      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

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
        <Link key={user._id} to="/connection-profile" state={{ user }}>
          <div className="flex items-center gap-4 bg-gray-900 text-white p-4 rounded-xl mb-4 cursor-pointer hover:bg-gray-800 transition">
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
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Connections;

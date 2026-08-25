import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addRequests, removeRequest } from "../utils/requestSlice";
import { useNavigate } from "react-router-dom";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);
  const navigate = useNavigate();

  const getRequests = async () => {
    try {
      if (requests) return;

      const res = await axios.get(BASE_URL + "/user/requests/received", {
        withCredentials: true,
      });

      dispatch(addRequests(res.data.data));
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const reviewRequest = async (status, _id) => {
    try {
      await axios.post(
        `${BASE_URL}/connection/request/review/${_id}/${status}`,
        {},
        {
          withCredentials: true,
        },
      );

      dispatch(removeRequest(_id));
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    getRequests();
  }, []);

  if (!requests) {
    return (
      <h2 className="text-center mt-10 text-xl">
        Fetching connection requests...
      </h2>
    );
  }

  if (requests.length === 0) {
    return (
      <h2 className="text-center mt-10 text-xl">
        No pending connection requests
      </h2>
    );
  }

  return (
    <div className="max-w-2xl mx-auto my-10">
      <h1 className="text-3xl font-bold text-center mb-7">
        Connection Requests
      </h1>

      {requests.map((request) => {
        const user = request.fromUserId;
        if (!user) return null;
        return (
          <div
            key={request._id}
            className="flex items-center justify-between bg-gray-900 hover:bg-gray-900/60 text-white p-4 rounded-xl mb-4 shadow-lg"
          >
            {/* Clickable profile section */}
            <div
              className="flex items-center gap-4 cursor-pointer flex-1"
              onClick={() =>
                navigate("/connection-profile", {
                  state: { user },
                })
              }
            >
              <img
                src={user.photoUrl}
                alt="User"
                className="w-20 h-20 rounded-full object-cover"
              />

              <div>
                <h2 className="text-xl font-semibold">
                  {user.firstName} {user.lastName}
                </h2>

                <p className="text-gray-400 text-sm mt-1">{user.about}</p>

                <p className="text-blue-400 text-sm mt-1">View profile</p>
              </div>
            </div>

            {/* Accept / Reject */}
            <div className="flex gap-3">
              <button
                className="btn btn-error"
                onClick={() => reviewRequest("rejected", request._id)}
              >
                Reject
              </button>

              <button
                className="btn btn-success"
                onClick={() => reviewRequest("accepted", request._id)}
              >
                Accept
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Requests;

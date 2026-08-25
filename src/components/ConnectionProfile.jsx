import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Crown } from "lucide-react";

const ConnectionProfile = ({
  profileUser,
  showBack = true,
  showEdit = false,
  onEdit,
}) => {
  const navigate = useNavigate();
  const { targetUserId } = useParams();

  const connections = useSelector((store) => store.connections);

  const connectionUser = connections?.find((user) => user._id === targetUserId);

  const user = profileUser || connectionUser;

  if (!user) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-xl">User profile not found</h2>
      </div>
    );
  }

  return (
    <div className="flex justify-center my-10">
      <div className="card bg-gray-900 text-white w-96 shadow-xl overflow-hidden">
        <div className="h-32 bg-linear-to-r from-purple-600 via-pink-500 to-indigo-500"></div>

        <div className="flex justify-center -mt-20">
          <img
            src={user.photoUrl}
            alt={`${user.firstName} ${user.lastName}`}
            className="w-40 h-40 rounded-full object-cover border-4 border-gray-900 shadow-xl"
          />
        </div>

        <div className="card-body px-6 pt-5 pb-5 gap-0">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">
              {user.firstName} {user.lastName}
            </h2>

            {user.isPremium && <Crown size={19} className="text-yellow-500" />}
          </div>

          <p className="mt-2">
            <span className="font-semibold text-blue-400">Age:</span> {user.age}
          </p>

          <p className="mt-1">
            <span className="font-semibold text-blue-400">Gender:</span>{" "}
            {user.gender}
          </p>

          {user.about && (
            <div className="mt-1">
              <h3 className="font-semibold text-blue-400 mb-1">About:</h3>
              <p className="text-gray-400">{user.about}</p>
            </div>
          )}

          {user.skills?.length > 0 && (
            <div>
              <h3 className="font-semibold text-blue-400 mt-1">Skills:</h3>

              <div className="flex flex-wrap gap-2 mt-2">
                {user.skills.map((skill, index) => (
                  <span key={index} className="badge badge-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end mt-5">
            {showBack && (
              <button
                className="btn btn-outline btn-sm"
                onClick={() => navigate(-1)}
              >
                Back
              </button>
            )}

            {showEdit && (
              <button
                className="btn btn-primary btn-sm font-bold bg-pink-400"
                onClick={onEdit}
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionProfile;

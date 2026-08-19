import { useLocation, useNavigate } from "react-router-dom";

const ConnectionProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;

  if (!user) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-xl">User profile not found</h2>

        <button
          className="btn btn-primary mt-4"
          onClick={() => navigate("/connections")}
        >
          Back to Connections
        </button>
      </div>
    );
  }

  return (
    <div className="flex justify-center mt-10">
      <div className="card bg-gray-900 text-white w-96 shadow-xl">
        <figure className="px-10 pt-10">
          <img
            src={user.photoUrl}
            alt={`${user.firstName} ${user.lastName}`}
            className="rounded-xl w-48 h-48 object-cover"
          />
        </figure>

        <div className="card-body">
          <h2 className="card-title text-2xl">
            {user.firstName} {user.lastName}
          </h2>

          {user.age && (
            <p>
              <span className="font-semibold">Age:</span> {user.age}
            </p>
          )}

          {user.gender && (
            <p>
              <span className="font-semibold">Gender:</span> {user.gender}
            </p>
          )}

          {user.about && <p className="text-gray-400 mt-2">{user.about}</p>}

          {user.skills?.length > 0 && (
            <div className="mt-3">
              <h3 className="font-semibold mb-2">Skills</h3>

              <div className="flex flex-wrap gap-2">
                {user.skills.map((skill, index) => (
                  <span key={index} className="badge badge-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="card-actions justify-end mt-4">
            <button
              className="btn btn-outline"
              onClick={() => navigate("/connections")}
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionProfile;

import { useLocation, useNavigate } from "react-router-dom";
import UserCard from "./UserCard";

const ConnectionProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;

  if (!user) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-xl mb-4">User not found</h2>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/connections")}
        >
          Back to Connections
        </button>
      </div>
    );
  }

  return (
    <div className="flex justify-center mt-10">
      <UserCard user={user} showActions={false} />
    </div>
  );
};

export default ConnectionProfile;

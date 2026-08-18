const UserCard = ({ user }) => {
  return (
    <div className="card bg-gray-900 w-[40%] shadow-xl overflow-hidden">
      <figure className="h-100">
        <img
          src={user.photoUrl}
          alt="User"
          className="w-full h-full object-cover"
        />
      </figure>

      <div className="card-body text-white">
        <h2 className="card-title">
          {user.firstName} {user.lastName}
        </h2>

        <p>{user.about}</p>

        <div className="card-actions justify-center gap-8 mt-3">
          <button className="btn btn-circle btn-lg btn-error">✕</button>
          <button className="btn btn-circle btn-lg btn-success">♥</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;

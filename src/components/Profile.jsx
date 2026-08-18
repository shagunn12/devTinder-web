import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import UserCard from "./UserCard";

const Profile = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [age, setAge] = useState(user?.age || "");
  const [gender, setGender] = useState(user?.gender || "");
  const [about, setAbout] = useState(user?.about || "");
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");

  if (!user) return null;

  const previewUser = {
    ...user,
    firstName,
    lastName,
    age,
    gender,
    about,
    photoUrl,
  };

  const handleSave = async () => {
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          age,
          gender,
          about,
          photoUrl,
        },
        {
          withCredentials: true,
        },
      );

      dispatch(addUser(res.data.data));

      setShowToast(true);
      setIsEditing(false);

      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center gap-10 my-10">
      <div className="card bg-gray-900 w-96 shadow-xl p-6 text-white">
        {!isEditing ? (
          <>
            <img
              src={user.photoUrl}
              alt="Profile"
              className="w-full h-80 object-cover rounded-xl"
            />

            <h2 className="text-2xl font-bold mt-4">
              {user.firstName} {user.lastName}
            </h2>

            <p>{user.age}</p>
            <p>{user.about}</p>

            <button
              className="btn btn-primary mt-5"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          </>
        ) : (
          <>
            <input
              className="input mb-3"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
            />

            <input
              className="input mb-3"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
            />

            <input
              className="input mb-3"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Age"
            />

            <input
              className="input mb-3"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              placeholder="Gender"
            />

            <textarea
              className="textarea mb-3"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="About"
            />

            <input
              className="input mb-3"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="Photo URL"
            />

            <div className="flex gap-3 mt-4">
              <button
                className="btn btn-secondary"
                onClick={() => setShowPreview(!showPreview)}
              >
                {showPreview ? "Hide Preview" : "Preview Card"}
              </button>

              <button className="btn btn-success" onClick={handleSave}>
                Save
              </button>

              <button className="btn" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </div>
          </>
        )}
        {showToast && (
          <div className="toast toast-top toast-end">
            <div className="alert alert-success">
              <span>Profile updated successfully!</span>
            </div>
          </div>
        )}
      </div>

      {isEditing && showPreview && <UserCard user={previewUser} />}
    </div>
  );
};

export default Profile;

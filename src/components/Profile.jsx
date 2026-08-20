import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";

import UserCard from "./UserCard";
import ConnectionProfile from "./ConnectionProfile";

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

      setIsEditing(false);
      setShowPreview(false);
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center gap-10 my-10">
      {!isEditing ? (
        <ConnectionProfile
          profileUser={user}
          showBack={false}
          showEdit={true}
          onEdit={() => setIsEditing(true)}
        />
      ) : (
        <div className="card bg-gray-900 text-white w-96 shadow-xl p-6">
          <input
            className="input w-full mb-3"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First Name"
          />

          <input
            className="input w-full mb-3"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
          />

          <input
            type="number"
            className="input w-full mb-3"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
          />

          <select
            className="select w-full mb-3"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="others">Others</option>
          </select>

          <textarea
            className="textarea w-full mb-3"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="About"
          />

          <input
            className="input w-full mb-3"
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

            <button
              className="btn"
              onClick={() => {
                setIsEditing(false);
                setShowPreview(false);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {isEditing && showPreview && <UserCard user={previewUser} />}

      {showToast && (
        <div className="toast toast-top toast-end">
          <div className="alert alert-success">
            <span>Profile updated successfully!</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;

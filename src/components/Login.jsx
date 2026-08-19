import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  // Login
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");

  // Signup
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [about, setAbout] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");

  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // LOGIN
      if (isLogin) {
        const res = await axios.post(
          BASE_URL + "/login",
          {
            emailId,
            password,
          },
          {
            withCredentials: true,
          },
        );

        dispatch(addUser(res.data));

        return navigate("/");
      }

      // SIGNUP
      const res = await axios.post(
        BASE_URL + "/signup",
        {
          firstName,
          lastName,
          emailId,
          password,
          age,
          gender,
          about,
          photoUrl,
        },
        {
          withCredentials: true,
        },
      );

      dispatch(addUser(res.data));

      return navigate("/");
    } catch (err) {
      console.log(err);

      const backendError = err.response?.data;

      setError(
        typeof backendError === "string"
          ? backendError
          : backendError?.message || "Something went wrong",
      );
    }
  };

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setError("");
  };

  return (
    <div className="flex justify-center items-center min-h-[75vh] py-10">
      <form onSubmit={handleSubmit}>
        <fieldset className="fieldset bg-gray-900 border border-gray-700 rounded-2xl w-[390px] p-7 shadow-2xl">
          {/* Heading */}
          <div className="text-center mb-5">
            <h2 className="text-3xl font-bold text-white">
              {isLogin ? "Welcome Back 👋" : "Join DevTinder 🚀"}
            </h2>

            {isLogin && (
              <p className="text-gray-400 text-sm mt-2">
                Connect with developers who match your vibe.
              </p>
            )}
          </div>

          {/* Signup name fields */}
          {!isLogin && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">First Name</label>

                <input
                  type="text"
                  className="input bg-gray-800 w-full"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div>
                <label className="label">Last Name</label>

                <input
                  type="text"
                  className="input bg-gray-800 w-full"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Email */}
          <label className="label mt-2">Email Id</label>

          <input
            type="email"
            className="input bg-gray-800 w-full"
            placeholder="Email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            autoComplete="email"
          />

          <label className="label">Password</label>
          <input
            type="password"
            className="input bg-gray-800 w-full"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isLogin ? "current-password" : "new-password"}
          />

          {/* Signup extra fields */}
          {!isLogin && (
            <>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <div>
                  <label className="label">Age</label>

                  <input
                    type="number"
                    className="input bg-gray-800 w-full"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>

                <div>
                  <label className="label">Gender</label>

                  <select
                    className="select bg-gray-800 w-full"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="others">Others</option>
                  </select>
                </div>
              </div>

              <label className="label mt-2">Profile Photo</label>

              <input
                type="text"
                className="input bg-gray-800 w-full"
                placeholder="Paste photo URL"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
              />

              <label className="label mt-2">About</label>

              <textarea
                className="textarea bg-gray-800 w-full"
                placeholder="Tell us something about yourself..."
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              />
            </>
          )}

          {/* Error */}
          {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

          {/* Submit */}
          <button type="submit" className="btn btn-primary w-full mt-5">
            {isLogin ? "Login →" : "Create Account 🚀"}
          </button>

          {/* Toggle */}
          <p className="text-center text-sm text-gray-400 mt-5">
            {isLogin ? "New to DevTinder?" : "Already have an account?"}

            <button
              type="button"
              className="text-indigo-400 font-semibold ml-1 hover:underline cursor-pointer"
              onClick={handleToggle}
            >
              {isLogin ? "Create account" : "Login"}
            </button>
          </p>
        </fieldset>
      </form>
    </div>
  );
};

export default Login;

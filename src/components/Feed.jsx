import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";
import UserCardShimmer from "./UserCardShimmer";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  const getFeed = async () => {
    if (feed) return;

    try {
      const res = await axios.get(BASE_URL + "/feed", {
        withCredentials: true,
      });

      dispatch(addFeed(res.data.data));
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  if (!feed) {
    return (
      <div className="flex justify-center my-10">
        <UserCardShimmer />
      </div>
    );
  }

  if (feed.length === 0) {
    return (
      <h2 className="text-center mt-20 text-2xl font-semibold">
        You&apos;ve reached the end of the stack! 🚀
        <p className="text-gray-400 text-base mt-2">
          Fresh devs will compile here soon 👨‍💻👩‍💻
        </p>
      </h2>
    );
  }

  return (
    <div className="flex justify-center mt-10">
      <UserCard user={feed[0]} />
    </div>
  );
};

export default Feed;

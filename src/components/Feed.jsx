import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed, clearFeed } from "../utils/feedSlice";
import FeedProfile from "./FeedProfile";

const Feed = () => {
  const dispatch = useDispatch();
  const handleOperation = async (status, toUserId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + toUserId,
        {},
        { withCredentials: true },
      );
      dispatch(clearFeed(data._id));
    } catch (error) {}
  };
  const feed = useSelector((store) => store.feed);
  const getFeed = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      console.log(res.data);
      dispatch(addFeed(res.data));
    } catch (error) {}
  };
  useEffect(() => {
    getFeed();
  }, []);
  if (!feed) return;
  if (feed.length === 0) return <h1>no users</h1>;
  const data = feed[0];
  return (
    <div>
      <h1>feed</h1>
      <div className="flex items-center justify-center">
        {feed && (
          <div className="">
            <FeedProfile data={data}>
              <div className="flex items-center justify-center gap-4 py-3">
                <button className="border px-2 py-1" onClick={() => handleOperation("ignored", data._id)}>
                  Ignore
                </button>
                <button
                  className="border px-2 py-1" onClick={() => handleOperation("interested", data._id)}>
                  Interested
                </button>
              </div>
            </FeedProfile>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;

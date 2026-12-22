import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { clearFeed } from "../utils/feedSlice";

const FeedProfile = ({ data, children }) => {
  const dispatch = useDispatch();

  return (
    <div className="w-[350px] border-4 rounded-4xl overflow-hidden relative">
      <figure className="relative h-[380px] ">
        <img
          src={data?.photoUrl}
          alt="Profile"
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

        {/* Online Badge */}
        <span className="absolute top-4 left-4 text-white">● Online</span>

        {/* Name & Age */}
        <div className="absolute bottom-5 left-5 text-white">
          <h2 className="text-3xl font-bold">
            {data.fName}{" "}{data.lName},{data.age}
          </h2>
          <p className="text-sm opacity-90 mt-1">{data.role}</p>
          {/* <p className="text-sm opacity-90 mt-1">{data.gender}</p> */}
        </div>
      </figure>

      {/* Profile Details */}
      <div className="gap-4 bg-yellow-200">
        {/* <h3 className="font-bold text-lg">About Me</h3> */}
        <p className="text-sm text-gray-500 mt-1">{data.about}</p>
        <p className="text-sm text-gray-500 mt-1">
          {data.location?.city},{data.location?.country}
        </p>
        <div>
          <h3 className="font-bold text-lg mb-1">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((i) => (
              <span className="border rounded-full text-sm px-2">{i}</span>
            ))}
          </div>
          <h3 className="font-bold text-lg mb-1">Looking For</h3>
          <div className="flex flex-wrap gap-2">
            {data.lookingFor.map((i) => (
              <span className="border rounded-full text-sm px-2">{i}</span>
            ))}
          </div>
        </div>

        {/* Skills */}
      </div>
      {children}
    </div>
  );
};

export default FeedProfile;

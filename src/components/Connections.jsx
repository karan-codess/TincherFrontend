import axios from "axios";
import React, { useEffect, useInsertionEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { allConn } from "../utils/connectionSlice";
import { Link } from "react-router-dom";

const Connections = () => {
  const dispatch = useDispatch();
  const data = useSelector((store) => store.connection);
  const connection = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log(res);
      dispatch(allConn(res.data.data));
    } catch (error) {}
  };

  useEffect(() => {
    connection();
  }, []);

  if (!data) return;
  if (data.length === 0) return <h1>No connection</h1>;
  return (
    <div>
      <h1>Connections</h1>
      {data && (
        <div className="flex flex-col gap-4 max-w-3xl mx-auto ">
          {data.map((i) => (
            <div key={i._id} className="flex text-left items-center gap-4 border-5 bg-red-900">
              <img className="h-20 w-20" src={i.photoUrl} alt="" />
              <div className="flex justify-between items-center w-full">
                <div>
                  <h1>{i.fName + " " + i.lName}</h1>
                  <p>
                    {i.about}{" "}
                    <span className="bg-blue-400 border border-white px-1 text-xs">
                      {i.role}
                    </span>
                  </p>
                </div>
                <Link to={"/chat/"+i._id}><button className="bg-yellow-300 border-white border-2 px-4 py-1 rounded-lg">Chat</button></Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Connections;

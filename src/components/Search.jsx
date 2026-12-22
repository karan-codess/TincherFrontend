import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addSearch } from "../utils/searchSlice";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const Search = () => {
  const [params] = useSearchParams();
  const dispatch = useDispatch();
  const name = params.get("name");

  const searchData = useSelector((store) => store.search);
  // console.log(searchData);

  const searchUser = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/profile/search",
        { name },
        { withCredentials: true },
      );
      console.log(res.data.user);
      dispatch(addSearch(res.data.user || res.data.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if(name.trim().length>0){
      searchUser();
    }
  }, [name]);

  if(searchData.length===0) return <h1>No result found for {name}</h1>
  return (
    <div className="max-w-2xl mx-auto  text-center">
      <h1>Search results for {name}</h1>
      <div className="flex flex-col bg-blue-400 gap-2">
        {searchData.map((i) => (
          <div className="flex items-center bg-red-700">
            <img className="h-20 w-20 object-cover" src={i.photoUrl} alt="" />
            <div className="text-left">
              <h1>{i.fName}{" "}{i.lName}</h1>
              <p>{i.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;

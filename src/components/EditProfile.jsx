import React, { useState } from "react";
import FeedProfile from "./FeedProfile";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ data }) => {
  const [fName, setFName] = useState(data.fName);
  const [lName, setLName] = useState(data.lName);
  const [age, setAge] = useState(data.age);
  const [photoUrl, setPhotoUrl] = useState(data.photoUrl);
  const [about, setAbout] = useState(data.about);
  const [gender, setGender] = useState(data.gender);
  const [skills, setSkills] = useState(data.skills);
  const [skillsInput, setSkillsInput] = useState(data.skills.join(","));
  const [linkedin, setLinkedin] = useState(data.linkedin);
  const [github, setGithub] = useState(data.github);
  const [portfolio, setPortfolio] = useState(data.portfolio);
  const [lookingFor, setLookingFor] = useState(data.lookingFor);
  const [lookingForInput, setLookingForInput] = useState(
    data.lookingFor.join(","),
  );
  const [role, setRole] = useState(data.role);
  const [experience, setExperience] = useState(data.experience);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  // console.log(skills)
  const dispatch = useDispatch();
  const save = async () => {
    setError("");
    try {
      const updatedSkills = skillsInput
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean);
      const updatedLookingFor = lookingForInput
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean);

      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          fName,
          lName,
          age,
          gender,
          skills: updatedSkills,
          about,
          experience,
          linkedin,
          role,
          github,
          portfolio,
          lookingFor: updatedLookingFor,
        },
        { withCredentials: true },
      );
      //   console.log(res);

      setSkills(updatedSkills);
      setLookingFor(updatedLookingFor);
      dispatch(addUser(res.data.user));
      alert("updated");
    } catch (error) {
      console.log(error.response);
      setError(error.response.data);
    }
  };
  const changed = async () => {
    try {
      if (!image) {
        setError("Please select an image first");
        return;
      }
      const formData = new FormData();

      formData.append("photo", image);
      const res = await axios.patch(
        BASE_URL + "/profile/upload-photo",
        formData,
        { withCredentials: true },
      );
      dispatch(addUser(res.data.user));
      setPhotoUrl(res.data.user.photoUrl);
      setImage(null);
      alert("Profile photo updated successfully");
    } catch (error) {
      console.log(error.response);
      setError(error.response.data);
    }
  };

  return (
    <div className="max-w-5xl mx-auto flex bg-black p-4">
      <div className="max-w-xl shadow-xl bg-red-900">
        <h2 className="text-2xl font-bold">Edit Profile</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="space-y-4 mt-4"
        >
          <div className="flex">
            <div>
              <label className="label font-medium">First Name</label>
              <input
                type="text"
                value={fName}
                placeholder="Enter first name"
                className="input input-bordered w-full"
                onChange={(e) => setFName(e.target.value)}
              />
            </div>

            <div>
              <label className="label font-medium">Last Name</label>
              <input
                type="text"
                value={lName}
                placeholder="Enter last name"
                className="input input-bordered w-full"
                onChange={(e) => setLName(e.target.value)}
              />
            </div>
          </div>
          {/* <div>
            <label className="label font-medium">Photo URL</label>
            <input
              type="text"
              value={photoUrl}
              placeholder="Enter last name"
              className="input input-bordered w-full"
              onChange={(e) => setPhotoUrl(e.target.value)}
            />
          </div> */}
          <div className="flex">
            <div>
              <label className="label font-medium">Age</label>
              <input
                type="number"
                value={age}
                placeholder="Enter last name"
                className="input input-bordered w-full"
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div>
              <label className="label font-medium">Gender</label>
              <select
                value={gender}
                placeholder="Enter last name"
                className="select select-bordered w-full"
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="" disabled>
                  Select Gender
                </option>

                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="others">Others</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label font-medium">About</label>
            <input
              type="text"
              value={about}
              placeholder="Enter last name"
              className="input input-bordered w-full"
              onChange={(e) => setAbout(e.target.value)}
            />
          </div>
          <div>
            <label className="label font-medium">Skill</label>
            <input
              type="text"
              value={skillsInput}
              placeholder="e.g. React, JavaScript, Node.js"
              className="input input-bordered w-full"
              onChange={(e) => setSkillsInput(e.target.value)}
            />
          </div>
          <div className="flex justify-between">
            <div>
              <label className="label font-medium">Github</label>
              <input
                type="text"
                value={github}
                placeholder="Enter last name"
                className="input input-bordered w-full"
                onChange={(e) => setGithub(e.target.value)}
              />
            </div>
            <div>
              <label className="label font-medium">Linkedin</label>
              <input
                type="text"
                value={linkedin}
                placeholder="Enter last name"
                className="input input-bordered w-full"
                onChange={(e) => setLinkedin(e.target.value)}
              />
            </div>
            <div>
              <label className="label font-medium">Portfolio</label>
              <input
                type="text"
                value={portfolio}
                placeholder="Enter last name"
                className="input input-bordered w-full"
                onChange={(e) => setPortfolio(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="label font-medium">Looking For</label>
            <input
              type="text"
              value={lookingForInput}
              placeholder="Enter last name"
              className="input input-bordered w-full"
              onChange={(e) => setLookingForInput(e.target.value)}
            />
          </div>
          <div>
            <label className="label font-medium">Role</label>
            <input
              type="text"
              value={role}
              placeholder="Enter last name"
              className="input input-bordered w-full"
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
          <div>
            <label className="label font-medium">Experience</label>
            <select
              type="text"
              value={experience}
              placeholder="Enter last name"
              className="input input-bordered w-full"
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="Fresher">Fresher</option>

              <option value="Less than 1 year">Less than 1 year</option>
              <option value="1-2 years">1-2 years</option>
              <option value="2-5 years">2-5 years</option>
              <option value="5+ years">5+ years</option>
            </select>
          </div>
          <div>
            <label className="label font-medium">Photo URL</label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="file-input file-input-bordered w-full"
              onChange={(e) => setImage(e.target.files[0] || null)}
            />
            {image && <p className="text-sm mt-2">Selected: {image.name}</p>}
            <button
              type="button"
              disabled={!image}
              className="btn btn-secondary mt-3"
              onClick={changed}
            >
              Save
            </button>
          </div>

          <p className="text-red-600">{error}</p>

          <button type="submit" className="btn btn-primary w-full">
            Save Changes
          </button>
        </form>
      </div>
      <div className="">
        <FeedProfile
          data={{
            fName,
            lName,
            age,
            gender,
            about,
            photoUrl,
            skills,
            lookingFor,
            role,
          }}
        />
      </div>
    </div>
  );
};

export default EditProfile;

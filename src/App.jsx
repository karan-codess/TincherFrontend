import React from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Body from "./components/Body";
import Login from "./components/Login";
import Profile from "./components/Profile";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Feed from "./components/Feed";
import Connections from "./components/Connections";
import Requests from "./components/Requests";
import Search from "./components/Search";
import UserVerify from "./components/UserVerify";
import OtpVerify from "./components/OtpVerify";
import ResetPassword from "./components/ResetPassword";
import Premium from "./components/Premium";
import Chat from "./components/Chat";

const App = () => {
  return (
    <>
      <Provider store={appStore}>
        <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="/login" element={<Login />} />
            <Route path="/user-verify" element={<UserVerify />} />
            <Route path="/otp-verify" element={<OtpVerify />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/search" element={<Search />} />
            <Route path="/" element={<Feed />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/connection" element={<Connections/>}/>
            <Route path="/request" element={<Requests/>}/>
            <Route path="/premium" element={<Premium/>}/>
            <Route path="/chat/:id" element={<Chat/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
      </Provider>
    </>
  );
};

export default App;

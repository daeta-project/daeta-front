import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ChatbotProfile from "./pages/ChatbotProfile";
import Login from "./pages/Login";
import Test from "./pages/Test";
import Chatroom from "./pages/Chatroom";
import My from "./pages/My";
import Result from "./pages/Result";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/test" element={<Test />} />
        <Route path="/my" element={<My />} />
        <Route path="/chatbotProfile" element={<ChatbotProfile />} />
        <Route path="/chatroom" element={<Chatroom />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </>
  );
}

// Login->Test->Result->Home->Propfile->Chatroom
//                  ->Mypage

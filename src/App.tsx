import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./routes/home";
import ContentHome from "./routes/home/contentHome";
import FindProfile from "./routes/home/findProfile";
import Profile from "./routes/home/findProfile/profile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<ContentHome />} />
          <Route path="find" element={<FindProfile />}>
            <Route path=":name" element={<Profile/>} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

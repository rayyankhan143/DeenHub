import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Landing from "./pages/Landing.jsx";
import Home from "./pages/Home.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import Join from "./pages/Join.jsx";
import Admin from "./pages/Admin.jsx";
import NotFound from "./pages/NotFound.jsx";
import QuranTab from "./quran/QuranTab.jsx";
import Hadith from "./hadith/Hadith.jsx";
import Duas from "./worship/Duas.jsx";
import Sunnah from "./worship/Sunnah.jsx";
import Arena from "./compete/Arena.jsx";
import Certificates from "./compete/Certificates.jsx";
import Rewards from "./pages/Rewards.jsx";
import Help from "./desk/Help.jsx";
import Bookmarks from "./pages/Bookmarks.jsx";
import Community from "./community/Community.jsx";
import Profile from "./community/Profile.jsx";
import Academy from "./academy/Academy.jsx";
import Calendar from "./tools/Calendar.jsx";
import Qibla from "./tools/Qibla.jsx";
import Mosques from "./tools/Mosques.jsx";
import Reminders from "./tools/Reminders.jsx";
import Ramadan from "./tools/Ramadan.jsx";
import Khatm from "./tools/Khatm.jsx";
import Zakat from "./tools/Zakat.jsx";
import Names from "./tools/Names.jsx";
import ToolsHub from "./tools/ToolsHub.jsx";
import Qada from "./tools/Qada.jsx";
import Fasts from "./tools/Fasts.jsx";
import Halal from "./tools/Halal.jsx";
import Stories from "./stories/Stories.jsx";
import SurprisePage from "./surprise/Surprise.jsx";
import { PILLARS, SECTIONS } from "./tabs.js";
import Section from "./pages/Section.jsx";
import Settings from "./pages/Settings.jsx";
import InstallPage from "./install/Install.jsx";
import { GuestOnly, RequireAuth } from "./state/auth.jsx";

export default function App() {
  return (
    <Routes>
      {/* Public: visitors see only the landing page and log in / sign up */}
      <Route path="/" element={<GuestOnly><Landing /></GuestOnly>} />
      <Route path="/login" element={<GuestOnly><Join mode="login" /></GuestOnly>} />
      <Route path="/signup" element={<GuestOnly><Join mode="signup" /></GuestOnly>} />
      {/* Old addresses of the sign-up page */}
      <Route path="/join" element={<Navigate to="/signup" replace />} />
      <Route path="/auth.html" element={<Navigate to="/signup" replace />} />

      {/* The app itself, only after logging in */}
      <Route element={<RequireAuth><Layout /></RequireAuth>}>
        <Route path="/home" element={<Home />} />
        {SECTIONS.map((s) => <Route key={s.path} path={s.path} element={<Section section={s} />} />)}
        <Route path="/settings" element={<Settings />} />
        <Route path="/install" element={<InstallPage />} />
        <Route path="/quran/*" element={<QuranTab />} />
        <Route path="/hadith/*" element={<Hadith />} />
        <Route path="/duas/*" element={<Duas />} />
        <Route path="/sunnah/*" element={<Sunnah />} />
        <Route path="/arena/*" element={<Arena />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/help" element={<Help />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/community/*" element={<Community />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/academy/*" element={<Academy />} />
        <Route path="/stories/*" element={<Stories />} />
        <Route path="/surprise/:n?" element={<SurprisePage />} />
        <Route path="/tools" element={<ToolsHub />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/qibla" element={<Qibla />} />
        <Route path="/mosques" element={<Mosques />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/ramadan" element={<Ramadan />} />
        <Route path="/khatm" element={<Khatm />} />
        <Route path="/zakat" element={<Zakat />} />
        <Route path="/names" element={<Names />} />
        <Route path="/qada" element={<Qada />} />
        <Route path="/fasts" element={<Fasts />} />
        <Route path="/halal" element={<Halal />} />
        {PILLARS.filter((p) => !p.live).map((p) => (
          <Route key={p.path} path={p.path.slice(1) + "/*"} element={<ComingSoon pillar={p} />} />
        ))}
        <Route path="/admin" element={<RequireAuth admin><Admin /></RequireAuth>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

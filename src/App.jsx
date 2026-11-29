import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";
import Join from "./pages/Join.jsx";
import NotFound from "./pages/NotFound.jsx";
import { PILLARS } from "./tabs.js";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {PILLARS.map((p) => (
          <Route key={p.path} path={p.path.slice(1) + "/*"} element={<ComingSoon pillar={p} />} />
        ))}
        <Route path="join" element={<Join />} />
        {/* Old address of the sign-up page */}
        <Route path="auth.html" element={<Join />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

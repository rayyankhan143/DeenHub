import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Explorer from "./Explorer.jsx";
import Reader from "./Reader.jsx";
import Player from "./Player.jsx";
import { stopRecitation } from "./audio.js";
import NotFound from "../pages/NotFound.jsx";
import "./quran.css";

// The Quran tab: the list of Surahs and Juz, the reader, and the audio bar.
export default function QuranTab() {
  // Leaving the Quran tab stops the recitation (moving between Quran pages doesn't).
  useEffect(
    () => () => {
      setTimeout(() => {
        if (!window.location.pathname.startsWith("/quran")) stopRecitation();
      }, 0);
    },
    []
  );

  return (
    <>
      <Routes>
        <Route index element={<Explorer />} />
        <Route path="juz/:id" element={<Reader kind="juz" />} />
        <Route path=":id" element={<Reader kind="chapter" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Player />
    </>
  );
}

import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/Home";
import MonsterPage from "./pages/MonsterPage";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<HomePage />}
      />

      <Route
        path="/monster/:name"
        element={<MonsterPage />}
      />

    </Routes>
  );
}

export default App;
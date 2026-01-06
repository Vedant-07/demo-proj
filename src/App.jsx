import { Route, Routes } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProductPage from "./pages/ProductPage";
import RecordPage from "./pages/RecordPage";

function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />

        <Route path="login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="products" element={<ProductPage />} />
          <Route path="records" element={<RecordPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import Home           from "./pages/Home";
// import Login          from "./pages/Login";
// import Register       from "./pages/Register";
// import AdminDashboard from "./pages/AdminDashboard";
// import ClientPortal   from "./pages/ClientPortal";
// import ProtectedRoute from "./pages/ProtectedRoute";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/"         element={<Home />} />
//         <Route path="/client"   element={<ClientPortal />} />
//         <Route path="/login"    element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/admin"    element={
//           <ProtectedRoute><AdminDashboard /></ProtectedRoute>
//         } />
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home           from "./pages/Home";
import Login          from "./pages/Login";
import Register       from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import ClientPortal   from "./pages/ClientPortal";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/client"   element={<ClientPortal />} />
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin"    element={
          <ProtectedRoute><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

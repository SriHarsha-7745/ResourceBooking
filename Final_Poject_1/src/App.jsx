import { Routes, Route, Link } from "react-router-dom";
import ResourceList from "./components/ResourceList";
import ResourceDetail from "./components/ResourceDetail";
import NotFound from "./components/NotFound";

function App() {
  return (
    <div className="app-container">
      <h1>Resource Booking System</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/resources">Resources</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Welcome to the Booking System</h2>} />
        <Route path="/resources" element={<ResourceList />} />
        <Route path="/resources/:id" element={<ResourceDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddCGPA from "./components/AddCGPA";
import ViewCGPA from "./components/ViewCGPA";

const App = () => {
  const [studentData, setStudentData] = useState(null);

  return (
    <Router>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <nav>
          <Link to="/" style={{ marginRight: "20px" }}>Add CGPA</Link>
          <Link to="/view-cgpa">View CGPA</Link>
        </nav>
        <hr />
        <Routes>
          <Route path="/" element={<AddCGPA setStudentData={setStudentData} />} />
          <Route path="/view-cgpa" element={<ViewCGPA studentData={studentData} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;

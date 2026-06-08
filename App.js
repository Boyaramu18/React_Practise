import React, { useState, useEffect } from "react";

function App() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Applied");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedData = localStorage.getItem("applications");
    if (savedData) {
      setApplications(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  const addApplication = () => {
    if (!company || !position) return;

    const newApplication = {
      id: Date.now(),
      company,
      position,
      status,
    };

    setApplications([...applications, newApplication]);

    setCompany("");
    setPosition("");
    setStatus("Applied");
  };

  const deleteApplication = (id) => {
    setApplications(
      applications.filter((app) => app.id !== id)
    );
  };

  const filteredApps = applications.filter(
    (app) =>
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.position.toLowerCase().includes(search.toLowerCase())
  );

  const appliedCount = applications.filter(
    (a) => a.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (a) => a.status === "Interview Scheduled"
  ).length;

  const selectedCount = applications.filter(
    (a) => a.status === "Selected"
  ).length;

  const rejectedCount = applications.filter(
    (a) => a.status === "Rejected"
  ).length;

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>

      <div className="dashboard">
        <div className="card">
          <h2>{appliedCount}</h2>
          <p>Applied</p>
        </div>

        <div className="card">
          <h2>{interviewCount}</h2>
          <p>Interview Scheduled</p>
        </div>

        <div className="card">
          <h2>{selectedCount}</h2>
          <p>Selected</p>
        </div>

        <div className="card">
          <h2>{rejectedCount}</h2>
          <p>Rejected</p>
        </div>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview Scheduled</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>

        <button onClick={addApplication}>
          Add Application
        </button>
      </div>

      <input
        className="search"
        type="text"
        placeholder="Search Company or Position"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Position</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredApps.map((app) => (
            <tr key={app.id}>
              <td>{app.company}</td>
              <td>{app.position}</td>
              <td>{app.status}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteApplication(app.id)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
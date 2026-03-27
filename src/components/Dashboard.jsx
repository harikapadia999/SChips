import React, { useState, useEffect } from "react";
import ActivityTable from "./ActivityTable";
import DailyReport from "./DailyReport";
import BulbStatus from "./BulbStatus";
import moment from "moment";
import "./Dashboard.css";

const Dashboard = () => {
  const [startDate, setStartDate] = useState(
    moment().subtract(7, "days").format("YYYY-MM-DD")
  );
  const [endDate, setEndDate] = useState(moment().format("YYYY-MM-DD"));
  const [activeTab, setActiveTab] = useState("activity");
  const [refreshKey, setRefreshKey] = useState(0);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Simulate connection status changes
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.1); // 90% uptime
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);

    // Show refresh feedback
    const btn = document.querySelector(".refresh-btn");
    if (btn) {
      btn.style.transform = "rotate(360deg)";
      setTimeout(() => {
        btn.style.transform = "rotate(0deg)";
      }, 500);
    }
  };

  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);

    // If start date is after end date, adjust end date
    if (moment(newStartDate).isAfter(moment(endDate))) {
      setEndDate(newStartDate);
    }
  };

  const handleEndDateChange = (e) => {
    const newEndDate = e.target.value;
    setEndDate(newEndDate);

    // If end date is before start date, adjust start date
    if (moment(newEndDate).isBefore(moment(startDate))) {
      setStartDate(newEndDate);
    }
  };

  const getDateRangeText = () => {
    if (startDate === endDate) {
      return moment(startDate).format("MMM DD, YYYY");
    }
    return `${moment(startDate).format("MMM DD")} - ${moment(endDate).format("MMM DD, YYYY")}`;
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>X-RAY Machine Monitor</h1>
          <div className="connection-status">
            <div
              className={`status-indicator ${isOnline ? "online" : "offline"}`}
            ></div>
            <span className="status-text">
              {isOnline ? "Connected" : "Reconnecting..."}
            </span>
          </div>
        </div>
        <div className="header-controls">
          <div className="date-range-container">
            <label>📅 Date Range:</label>
            <div className="date-inputs">
              <div className="date-input-group">
                <label className="date-label">From:</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={handleStartDateChange}
                  className="date-picker"
                  max={moment().format("YYYY-MM-DD")}
                />
              </div>
              <div className="date-input-group">
                <label className="date-label">To:</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={handleEndDateChange}
                  className="date-picker"
                  min={startDate}
                  max={moment().format("YYYY-MM-DD")}
                />
              </div>
            </div>
            <div className="date-range-display">{getDateRangeText()}</div>
          </div>
          <button onClick={handleRefresh} className="refresh-btn">
            🔄 Refresh
          </button>
        </div>
      </header>

      <nav className="dashboard-nav">
        <button
          className={`nav-btn ${activeTab === "activity" ? "active" : ""}`}
          onClick={() => setActiveTab("activity")}
        >
          <span className="nav-icon">📊</span>
          Machine Activity
        </button>
        <button
          className={`nav-btn ${activeTab === "daily" ? "active" : ""}`}
          onClick={() => setActiveTab("daily")}
        >
          <span className="nav-icon">📅</span>
          Daily Report
        </button>
        <button
          className={`nav-btn ${activeTab === "bulb" ? "active" : ""}`}
          onClick={() => setActiveTab("bulb")}
        >
          <span className="nav-icon">💡</span>
          Bulb Status
        </button>
      </nav>

      <main className="dashboard-content">
        {activeTab === "activity" && (
          <ActivityTable
            startDate={startDate}
            endDate={endDate}
            refreshKey={refreshKey}
          />
        )}
        {activeTab === "daily" && (
          <DailyReport
            startDate={startDate}
            endDate={endDate}
            refreshKey={refreshKey}
          />
        )}
        {activeTab === "bulb" && <BulbStatus refreshKey={refreshKey} />}
      </main>
    </div>
  );
};

export default Dashboard;

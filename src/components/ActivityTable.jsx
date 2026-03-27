// Update the ActivityTable component to accept startDate and endDate
import React, { useState, useEffect } from "react";
import { mockLogs } from "../data/mockData";
import moment from "moment";
import "./ActivityTable.css";

const ActivityTable = ({ startDate, endDate, refreshKey }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalWorkingTime: 0,
    averageSessionTime: 0,
    efficiency: 0,
  });

  useEffect(() => {
    fetchLogs();
  }, [startDate, endDate, refreshKey]);

  const fetchLogs = async () => {
    setLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Filter logs for date range
    const start = moment(startDate);
    const end = moment(endDate);

    const filteredLogs = mockLogs.filter((log) => {
      const logDate = moment(log.onTime);
      return logDate.isBetween(start, end, "day", "[]");
    });

    setLogs(filteredLogs);

    // Calculate stats
    const totalSessions = filteredLogs.length;
    const totalWorkingTime = filteredLogs.reduce(
      (sum, log) => sum + log.durationSeconds,
      0
    );
    const averageSessionTime =
      totalSessions > 0 ? totalWorkingTime / totalSessions : 0;
    const daysDiff = end.diff(start, "days") + 1;
    const efficiency = (totalWorkingTime / (daysDiff * 24 * 3600)) * 100;

    setStats({
      totalSessions,
      totalWorkingTime,
      averageSessionTime,
      efficiency: parseFloat(efficiency.toFixed(1)),
    });

    setLoading(false);
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  const formatTime = (dateString) => {
    return moment(dateString).format("HH:mm:ss");
  };

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 70) return "high";
    if (efficiency >= 40) return "medium";
    return "low";
  };

  const getDateRangeText = () => {
    if (startDate === endDate) {
      return moment(startDate).format("MMM DD, YYYY");
    }
    return `${moment(startDate).format("MMM DD")} - ${moment(endDate).format("MMM DD, YYYY")}`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading machine activity...</p>
      </div>
    );
  }

  return (
    <div className="activity-table-container">
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon"></div>
          <div className="stat-content">
            <h3>Total Sessions</h3>
            <div className="stat-value">{stats.totalSessions}</div>
            <div className="stat-subtitle">Selected period</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon"></div>
          <div className="stat-content">
            <h3>Total Working Time</h3>
            <div className="stat-value">
              {formatDuration(stats.totalWorkingTime)}
            </div>
            <div className="stat-subtitle">
              {(stats.totalWorkingTime / 3600).toFixed(1)} hours
            </div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon"></div>
          <div className="stat-content">
            <h3>Average Session</h3>
            <div className="stat-value">
              {formatDuration(Math.floor(stats.averageSessionTime))}
            </div>
            <div className="stat-subtitle">Per session</div>
          </div>
        </div>

        <div className={`stat-card ${getEfficiencyColor(stats.efficiency)}`}>
          <div className="stat-icon"></div>
          <div className="stat-content">
            <h3>Efficiency</h3>
            <div className="stat-value">{stats.efficiency}%</div>
            <div className="stat-subtitle">Period utilization</div>
          </div>
        </div>
      </div>

      <div className="table-section">
        <div className="section-header">
          <h2> Machine Activity Log - {getDateRangeText()}</h2>
          <div className="table-actions">
            <button className="export-btn">Export</button>
            <button className="filter-btn">Filter</button>
          </div>
        </div>

        {logs.length === 0 ? (
          <div className="no-data-container">
            <div className="no-data-icon">📭</div>
            <h3>No Activity Recorded</h3>
            <p>
              No machine activity was recorded for the selected period:{" "}
              {getDateRangeText()}
            </p>
          </div>
        ) : (
          <div className="table-container">
            <table className="activity-table">
              <thead>
                <tr>
                  <th> Device ID</th>
                  <th> Date</th>
                  <th> ON Time</th>
                  <th> OFF Time</th>
                  <th> Working Time</th>
                  <th> Status</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, index) => (
                  <tr key={index} className="table-row">
                    <td>
                      <div className="device-cell">
                        <div className="device-indicator"></div>
                        <span className="device-id">{log.deviceId}</span>
                      </div>
                    </td>
                    <td className="date-cell">
                      {moment(log.onTime).format("MMM DD, YYYY")}
                    </td>
                    <td className="time-cell">
                      <div className="time-badge on-time">
                        {formatTime(log.onTime)}
                      </div>
                    </td>
                    <td className="time-cell">
                      <div className="time-badge off-time">
                        {formatTime(log.offTime)}
                      </div>
                    </td>
                    <td className="duration-cell">
                      <div className="duration-badge">
                        {formatDuration(log.durationSeconds)}
                      </div>
                    </td>
                    <td>
                      <span className="status-badge completed">
                        ✅ Completed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityTable;

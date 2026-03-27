import React, { useState, useEffect } from "react";
import { mockBulbStatus } from "../data/mockData";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import moment from "moment";
import "./BulbStatus.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const BulbStatus = ({ refreshKey }) => {
  const [bulbStatuses, setBulbStatuses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBulbStatus();
  }, [refreshKey]);

  const fetchBulbStatus = async () => {
    setLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    setBulbStatuses(mockBulbStatus);
    setLoading(false);
  };

  const handleResetBulb = async (deviceId) => {
    if (
      !window.confirm(
        `Are you sure you want to reset bulb usage for ${deviceId}?\n\nThis action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Update local state
      setBulbStatuses((prev) =>
        prev.map((bulb) =>
          bulb.deviceId === deviceId
            ? {
                ...bulb,
                usageHours: 0,
                remainingHours: bulb.limitHours,
                status: "OK",
                lastResetDate: moment().toISOString(),
              }
            : bulb
        )
      );

      // Show success message
      const successDiv = document.createElement("div");
      successDiv.className = "success-toast";
      successDiv.innerHTML = `✅ Bulb usage reset successfully for ${deviceId}`;
      document.body.appendChild(successDiv);

      setTimeout(() => {
        if (document.body.contains(successDiv)) {
          document.body.removeChild(successDiv);
        }
      }, 3000);
    } catch (err) {
      alert("Failed to reset bulb usage. Please try again.");
      console.error("Error resetting bulb:", err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "OK":
        return "#4CAF50";
      case "REPLACE_SOON":
        return "#FF9800";
      case "REPLACE_NOW":
        return "#F44336";
      default:
        return "#9E9E9E";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "OK":
        return "Good Condition";
      case "REPLACE_SOON":
        return "Replace Soon";
      case "REPLACE_NOW":
        return "Replace Now";
      default:
        return "Unknown";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "OK":
        return "✅";
      case "REPLACE_SOON":
        return "⚠️";
      case "REPLACE_NOW":
        return "🚨";
      default:
        return "❓";
    }
  };

  const createChartData = (bulb) => {
    const usedPercentage = Math.min(
      (bulb.usageHours / bulb.limitHours) * 100,
      100
    );
    const remainingPercentage = Math.max(100 - usedPercentage, 0);

    return {
      labels: ["Used", "Remaining"],
      datasets: [
        {
          data: [usedPercentage, remainingPercentage],
          backgroundColor: [getStatusColor(bulb.status), "#E0E0E0"],
          borderWidth: 0,
          cutout: "70%",
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.label}: ${context.parsed.toFixed(1)}%`;
          },
        },
      },
    },
  };

  const calculateDaysRemaining = (bulb) => {
    if (bulb.remainingHours <= 0) return 0;

    // Estimate based on recent usage (assume 8 hours per day average)
    const avgHoursPerDay = 8;
    return Math.floor(bulb.remainingHours / avgHoursPerDay);
  };

  const getBulbHealth = (bulb) => {
    const percentage = (bulb.usageHours / bulb.limitHours) * 100;
    if (percentage < 50) return "excellent";
    if (percentage < 75) return "good";
    if (percentage < 90) return "fair";
    return "poor";
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading bulb status...</p>
      </div>
    );
  }

  // Calculate overall statistics
  const totalBulbs = bulbStatuses.length;
  const criticalBulbs = bulbStatuses.filter(
    (b) => b.status === "REPLACE_NOW"
  ).length;
  const warningBulbs = bulbStatuses.filter(
    (b) => b.status === "REPLACE_SOON"
  ).length;
  const healthyBulbs = bulbStatuses.filter((b) => b.status === "OK").length;

  return (
    <div className="bulb-status-container">
      <div className="bulb-header">
        <div className="header-left">
          <h2> Bulb Lifetime Monitoring</h2>
          <p className="header-subtitle">
            Track and manage bulb replacement schedules
          </p>
        </div>
        <div className="header-stats">
          <div className="stat-item healthy">
            <span className="stat-number">{healthyBulbs}</span>
            <span className="stat-label">Healthy</span>
          </div>
          <div className="stat-item warning">
            <span className="stat-number">{warningBulbs}</span>
            <span className="stat-label">Warning</span>
          </div>
          <div className="stat-item critical">
            <span className="stat-number">{criticalBulbs}</span>
            <span className="stat-label">Critical</span>
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      {criticalBulbs > 0 && (
        <div className="alert-banner critical">
          <div className="alert-icon"></div>
          <div className="alert-content">
            <strong>Immediate Action Required!</strong>
            <p>
              {criticalBulbs} bulb(s) have exceeded their lifetime and need
              immediate replacement.
            </p>
          </div>
          <button className="alert-action">View Critical</button>
        </div>
      )}

      {warningBulbs > 0 && criticalBulbs === 0 && (
        <div className="alert-banner warning">
          <div className="alert-icon"></div>
          <div className="alert-content">
            <strong>Maintenance Scheduled</strong>
            <p>
              {warningBulbs} bulb(s) approaching end of life. Plan replacement
              soon.
            </p>
          </div>
          <button className="alert-action">Schedule Maintenance</button>
        </div>
      )}

      <div className="bulb-grid">
        {bulbStatuses.map((bulb, index) => (
          <div
            key={index}
            className={`bulb-card ${bulb.status.toLowerCase().replace("_", "-")} ${getBulbHealth(bulb)}`}
          >
            <div className="bulb-card-header">
              <div className="device-info">
                <h3 className="device-name">{bulb.deviceId}</h3>
                <span
                  className={`status-badge ${bulb.status.toLowerCase().replace("_", "-")}`}
                >
                  {getStatusIcon(bulb.status)} {getStatusText(bulb.status)}
                </span>
              </div>
            </div>

            <div className="bulb-chart-container">
              <div className="bulb-chart">
                <Doughnut data={createChartData(bulb)} options={chartOptions} />
                <div className="chart-center">
                  <div className="usage-percentage">
                    {Math.round((bulb.usageHours / bulb.limitHours) * 100)}%
                  </div>
                  <div className="usage-label">Used</div>
                </div>
              </div>

              <div className="chart-legend">
                <div className="legend-item">
                  <div
                    className="legend-color used"
                    style={{ backgroundColor: getStatusColor(bulb.status) }}
                  ></div>
                  <span>Used: {bulb.usageHours}h</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color remaining"></div>
                  <span>Remaining: {bulb.remainingHours}h</span>
                </div>
              </div>
            </div>

            <div className="bulb-details">
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Total Usage</span>
                  <span className="detail-value">
                    {bulb.usageHours} / {bulb.limitHours}h
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Days Remaining</span>
                  <span className="detail-value">
                    {calculateDaysRemaining(bulb)} days
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Last Reset</span>
                  <span className="detail-value">
                    {moment(bulb.lastResetDate).format("MMM DD, YYYY")}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Health Score</span>
                  <span
                    className={`detail-value health-${getBulbHealth(bulb)}`}
                  >
                    {getBulbHealth(bulb).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="bulb-actions">
              <button
                className="reset-btn"
                onClick={() => handleResetBulb(bulb.deviceId)}
              >
                Reset Usage
              </button>
              <button className="maintenance-btn">Schedule Maintenance</button>
            </div>

            {bulb.status === "REPLACE_NOW" && (
              <div className="critical-warning">
                <div className="warning-icon"></div>
                <div className="warning-text">
                  <strong>Critical:</strong> Replace bulb immediately to avoid
                  equipment damage!
                </div>
              </div>
            )}

            {bulb.status === "REPLACE_SOON" && (
              <div className="warning-notice">
                <div className="warning-icon"></div>
                <div className="warning-text">
                  <strong>Warning:</strong> Bulb replacement recommended within{" "}
                  {calculateDaysRemaining(bulb)} days
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BulbStatus;

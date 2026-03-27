import React, { useState, useEffect } from "react";
import { mockDailySummary } from "../data/mockData";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import moment from "moment";
import "./DailyReport.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DailyReport = ({ startDate, endDate, refreshKey }) => {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState(7);
  const [chartType, setChartType] = useState("line");

  useEffect(() => {
    fetchDailySummary();
  }, [refreshKey, dateRange]);

  const fetchDailySummary = async () => {
    setLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Filter data based on date range
    const start = moment(startDate);
    const end = moment(endDate);

    const filteredSummaries = mockDailySummary.filter((summary) => {
      const summaryDate = moment(summary.date);
      return summaryDate.isBetween(start, end, "day", "[]");
    });

    setSummaries(filteredSummaries);
    setLoading(false);
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatHours = (seconds) => {
    return (seconds / 3600).toFixed(1);
  };

  // Group data by device for charts
  const groupedData = summaries.reduce((acc, summary) => {
    if (!acc[summary.deviceId]) {
      acc[summary.deviceId] = [];
    }
    acc[summary.deviceId].push(summary);
    return acc;
  }, {});

  // Prepare chart data
  const dates = [...new Set(summaries.map((s) => s.date))].sort();
  const devices = Object.keys(groupedData);

  const colors = {
    machine01: "#ef4444",
    machine02: "#3b82f6",
    machine03: "#f59e0b",
  };

  const chartData = {
    labels: dates.map((date) => moment(date).format("MMM DD")),
    datasets: devices.map((deviceId) => ({
      label: deviceId,
      data: dates.map((date) => {
        const dayData = groupedData[deviceId]?.find((d) => d.date === date);
        return dayData
          ? parseFloat(formatHours(dayData.totalWorkingSeconds))
          : 0;
      }),
      borderColor: colors[deviceId] || "#666",
      backgroundColor: colors[deviceId] ? colors[deviceId] + "20" : "#66620",
      tension: 0.3,
      fill: false,
    })),
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: `Working Hours - Last ${dateRange} days`,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Hours",
        },
      },
    },
  };

  // Calculate summary stats
  const totalStats = summaries.reduce(
    (acc, summary) => {
      acc.totalHours += summary.totalWorkingSeconds / 3600;
      acc.totalSessions += summary.sessionCount;
      return acc;
    },
    { totalHours: 0, totalSessions: 0 }
  );

  const avgHoursPerDay = totalStats.totalHours / Math.max(dates.length, 1);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading daily report...</p>
      </div>
    );
  }

  return (
    <div className="daily-report-container">
      <div className="report-header">
        <div className="header-left">
          <h2>Daily Working Report</h2>
          <p className="report-subtitle">Performance analytics and trends</p>
        </div>
        <div className="header-controls">
          <div className="control-group">
            <label>Period:</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(parseInt(e.target.value))}
              className="period-select"
            >
              <option value={7}>Last 7 days</option>
              <option value={14}>Last 14 days</option>
              <option value={30}>Last 30 days</option>
            </select>
          </div>
          <div className="control-group">
            <label>Chart:</label>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="chart-select"
            >
              <option value="line">Line Chart</option>
              <option value="bar">Bar Chart</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Hours</h3>
          <div className="card-value">{totalStats.totalHours.toFixed(1)}h</div>
          <div className="card-subtitle">Last {dateRange} days</div>
        </div>
        <div className="summary-card">
          <h3>Total Sessions</h3>
          <div className="card-value">{totalStats.totalSessions}</div>
          <div className="card-subtitle">All machines</div>
        </div>
        <div className="summary-card">
          <h3>Daily Average</h3>
          <div className="card-value">{avgHoursPerDay.toFixed(1)}h</div>
          <div className="card-subtitle">Per day</div>
        </div>
        <div className="summary-card">
          <h3>Active Machines</h3>
          <div className="card-value">{devices.length}</div>
          <div className="card-subtitle">Currently monitored</div>
        </div>
      </div>

      {/* Chart Section */}
      {summaries.length > 0 && (
        <div className="chart-container">
          {chartType === "line" ? (
            <Line data={chartData} options={chartOptions} />
          ) : (
            <Bar data={chartData} options={chartOptions} />
          )}
        </div>
      )}

      {/* Data Table */}
      <div className="table-section">
        <div className="section-header">
          <h3>Detailed Daily Summary</h3>
          <button className="export-btn">Export CSV</button>
        </div>

        <table className="daily-report-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Device ID</th>
              <th>Working Time</th>
              <th>Sessions</th>
              <th>Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {summaries.map((summary, index) => {
              const workingHours = summary.totalWorkingSeconds / 3600;
              const efficiency = ((workingHours / 24) * 100).toFixed(1);

              return (
                <tr key={index}>
                  <td>{moment(summary.date).format("MMM DD, YYYY")}</td>
                  <td>
                    <span className="device-id">{summary.deviceId}</span>
                  </td>
                  <td>{formatDuration(summary.totalWorkingSeconds)}</td>
                  <td>{summary.sessionCount}</td>
                  <td>
                    <span
                      className={`efficiency-badge ${efficiency > 50 ? "high" : efficiency > 25 ? "medium" : "low"}`}
                    >
                      {efficiency}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DailyReport;

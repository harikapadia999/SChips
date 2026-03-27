// import axios from "axios";

// const API_BASE_URL =
//   process.env.REACT_APP_API_URL || "http://localhost:3001/api";

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   timeout: 10000,
// });

// export const machineAPI = {
//   getLogs: (params = {}) => api.get("/logs", { params }),
//   getDailySummary: (params = {}) => api.get("/daily-summary", { params }),
//   getBulbStatus: (params = {}) => api.get("/bulb-status", { params }),
//   resetBulbUsage: (deviceId) => api.post("/bulb-reset", { deviceId }),
// };

// export default api;
import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5173/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Mock data for demo purposes
const mockLogs = [
  {
    deviceId: "machine01",
    onTime: "2024-03-27T09:15:30Z",
    offTime: "2024-03-27T11:45:15Z",
    durationSeconds: 8985,
    createdAt: "2024-03-27T11:45:15Z",
  },
  {
    deviceId: "machine01",
    onTime: "2024-03-27T13:30:00Z",
    offTime: "2024-03-27T15:20:45Z",
    durationSeconds: 6645,
    createdAt: "2024-03-27T15:20:45Z",
  },
  {
    deviceId: "machine02",
    onTime: "2024-03-27T08:45:20Z",
    offTime: "2024-03-27T10:30:10Z",
    durationSeconds: 6290,
    createdAt: "2024-03-27T10:30:10Z",
  },
  {
    deviceId: "machine02",
    onTime: "2024-03-27T14:15:30Z",
    offTime: "2024-03-27T16:45:20Z",
    durationSeconds: 8990,
    createdAt: "2024-03-27T16:45:20Z",
  },
  {
    deviceId: "machine03",
    onTime: "2024-03-27T10:00:00Z",
    offTime: "2024-03-27T12:30:45Z",
    durationSeconds: 9045,
    createdAt: "2024-03-27T12:30:45Z",
  },
];

const mockDailySummary = [
  {
    deviceId: "machine01",
    date: "2024-03-27",
    totalWorkingSeconds: 28800,
    sessionCount: 6,
    updatedAt: "2024-03-27T18:00:00Z",
  },
  {
    deviceId: "machine02",
    date: "2024-03-27",
    totalWorkingSeconds: 25200,
    sessionCount: 5,
    updatedAt: "2024-03-27T18:00:00Z",
  },
  {
    deviceId: "machine03",
    date: "2024-03-27",
    totalWorkingSeconds: 30600,
    sessionCount: 7,
    updatedAt: "2024-03-27T18:00:00Z",
  },
  {
    deviceId: "machine01",
    date: "2024-03-26",
    totalWorkingSeconds: 27000,
    sessionCount: 5,
    updatedAt: "2024-03-26T18:00:00Z",
  },
  {
    deviceId: "machine02",
    date: "2024-03-26",
    totalWorkingSeconds: 32400,
    sessionCount: 8,
    updatedAt: "2024-03-26T18:00:00Z",
  },
  {
    deviceId: "machine03",
    date: "2024-03-26",
    totalWorkingSeconds: 21600,
    sessionCount: 4,
    updatedAt: "2024-03-26T18:00:00Z",
  },
];

const mockBulbStatus = [
  {
    deviceId: "machine01",
    usageHours: 742,
    limitHours: 1000,
    remainingHours: 258,
    status: "OK",
    lastResetDate: "2024-01-15T00:00:00Z",
  },
  {
    deviceId: "machine02",
    usageHours: 920,
    limitHours: 1000,
    remainingHours: 80,
    status: "REPLACE_SOON",
    lastResetDate: "2024-01-10T00:00:00Z",
  },
  {
    deviceId: "machine03",
    usageHours: 1050,
    limitHours: 1000,
    remainingHours: 0,
    status: "REPLACE_NOW",
    lastResetDate: "2024-01-05T00:00:00Z",
  },
];

export const machineAPI = {
  getLogs: async (params = {}) => {
    try {
      // Try real API first
      const response = await api.get("/logs", { params });
      return response;
    } catch (error) {
      console.log("Using mock data for logs");
      // Return mock data if API fails
      return { data: mockLogs };
    }
  },

  getDailySummary: async (params = {}) => {
    try {
      const response = await api.get("/daily-summary", { params });
      return response;
    } catch (error) {
      console.log("Using mock data for daily summary");
      return { data: mockDailySummary };
    }
  },

  getBulbStatus: async (params = {}) => {
    try {
      const response = await api.get("/bulb-status", { params });
      return response;
    } catch (error) {
      console.log("Using mock data for bulb status");
      return { data: mockBulbStatus };
    }
  },

  resetBulbUsage: async (deviceId) => {
    try {
      const response = await api.post("/bulb-reset", { deviceId });
      return response;
    } catch (error) {
      console.log("Mock: Bulb usage reset for", deviceId);
      return {
        data: { success: true, message: "Bulb usage reset successfully" },
      };
    }
  },
};

export default api;

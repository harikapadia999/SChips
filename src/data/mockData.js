import moment from "moment";

// Generate realistic mock data
const devices = ["machine01", "machine02", "machine03"];

// Generate machine logs for today
export const mockLogs = [
  {
    deviceId: "machine01",
    onTime: moment().hour(8).minute(15).second(30).toISOString(),
    offTime: moment().hour(10).minute(45).second(15).toISOString(),
    durationSeconds: 8985,
    createdAt: moment().hour(10).minute(45).second(15).toISOString(),
  },
  {
    deviceId: "machine01",
    onTime: moment().hour(11).minute(30).second(0).toISOString(),
    offTime: moment().hour(13).minute(20).second(45).toISOString(),
    durationSeconds: 6645,
    createdAt: moment().hour(13).minute(20).second(45).toISOString(),
  },
  {
    deviceId: "machine01",
    onTime: moment().hour(14).minute(0).second(0).toISOString(),
    offTime: moment().hour(16).minute(30).second(0).toISOString(),
    durationSeconds: 9000,
    createdAt: moment().hour(16).minute(30).second(0).toISOString(),
  },
  {
    deviceId: "machine02",
    onTime: moment().hour(8).minute(45).second(20).toISOString(),
    offTime: moment().hour(10).minute(30).second(10).toISOString(),
    durationSeconds: 6290,
    createdAt: moment().hour(10).minute(30).second(10).toISOString(),
  },
  {
    deviceId: "machine02",
    onTime: moment().hour(12).minute(15).second(30).toISOString(),
    offTime: moment().hour(14).minute(45).second(20).toISOString(),
    durationSeconds: 8990,
    createdAt: moment().hour(14).minute(45).second(20).toISOString(),
  },
  {
    deviceId: "machine02",
    onTime: moment().hour(15).minute(30).second(0).toISOString(),
    offTime: moment().hour(17).minute(15).second(0).toISOString(),
    durationSeconds: 6300,
    createdAt: moment().hour(17).minute(15).second(0).toISOString(),
  },
  {
    deviceId: "machine03",
    onTime: moment().hour(9).minute(0).second(0).toISOString(),
    offTime: moment().hour(11).minute(30).second(45).toISOString(),
    durationSeconds: 9045,
    createdAt: moment().hour(11).minute(30).second(45).toISOString(),
  },
  {
    deviceId: "machine03",
    onTime: moment().hour(13).minute(0).second(0).toISOString(),
    offTime: moment().hour(15).minute(45).second(0).toISOString(),
    durationSeconds: 9900,
    createdAt: moment().hour(15).minute(45).second(0).toISOString(),
  },
  {
    deviceId: "machine03",
    onTime: moment().hour(16).minute(15).second(0).toISOString(),
    offTime: moment().hour(17).minute(45).second(0).toISOString(),
    durationSeconds: 5400,
    createdAt: moment().hour(17).minute(45).second(0).toISOString(),
  },
];

// Generate daily summary for last 7 days
export const mockDailySummary = [];
for (let i = 6; i >= 0; i--) {
  const date = moment().subtract(i, "days").format("YYYY-MM-DD");

  devices.forEach((deviceId) => {
    const baseHours = 6 + Math.random() * 4; // 6-10 hours
    const sessions = 4 + Math.floor(Math.random() * 4); // 4-7 sessions

    mockDailySummary.push({
      deviceId,
      date,
      totalWorkingSeconds: Math.floor(baseHours * 3600),
      sessionCount: sessions,
      updatedAt: moment(date).hour(18).toISOString(),
    });
  });
}

// Bulb status data
export const mockBulbStatus = [
  {
    deviceId: "machine01",
    usageHours: 742,
    limitHours: 1000,
    remainingHours: 258,
    status: "OK",
    lastResetDate: moment().subtract(3, "months").toISOString(),
  },
  {
    deviceId: "machine02",
    usageHours: 920,
    limitHours: 1000,
    remainingHours: 80,
    status: "REPLACE_SOON",
    lastResetDate: moment().subtract(4, "months").toISOString(),
  },
  {
    deviceId: "machine03",
    usageHours: 1050,
    limitHours: 1000,
    remainingHours: 0,
    status: "REPLACE_NOW",
    lastResetDate: moment().subtract(5, "months").toISOString(),
  },
];

// Real-time status simulation
export const mockRealTimeStatus = {
  machine01: {
    isOnline: true,
    currentState: "ON",
    lastSeen: moment().toISOString(),
  },
  machine02: {
    isOnline: true,
    currentState: "OFF",
    lastSeen: moment().subtract(2, "minutes").toISOString(),
  },
  machine03: {
    isOnline: false,
    currentState: "OFF",
    lastSeen: moment().subtract(15, "minutes").toISOString(),
  },
};

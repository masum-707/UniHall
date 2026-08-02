const bcrypt = require("bcryptjs");

function truthyEnv(name) {
  const value = String(process.env[name] || "").trim().toLowerCase();
  return value === "1" || value === "true" || value === "yes" || value === "y";
}

function isDemoMode() {
  return truthyEnv("DEMO_MODE");
}

let cachedUsers = null;

function buildDemoUsers() {
  const defaultPassword = process.env.DEMO_PASSWORD || "demo12345";

  const adminPassword = process.env.DEMO_ADMIN_PASSWORD || defaultPassword;
  const staffPassword = process.env.DEMO_STAFF_PASSWORD || defaultPassword;
  const examControllerPassword =
    process.env.DEMO_EXAM_CONTROLLER_PASSWORD || defaultPassword;
  const studentPassword = process.env.DEMO_STUDENT_PASSWORD || defaultPassword;

  const now = new Date();

  // Notes:
  // - Keep role values aligned with what the frontend expects (lowercase).
  // - userId for the demo student is a valid-looking studentId so existing UI logic works.
  return [
    {
      userId: "DEMO_ADMIN",
      email: "admin@unihall.demo",
      password: bcrypt.hashSync(adminPassword, 10),
      name: "Demo Admin",
      role: "admin",
      isActive: 1,
      hallId: null,
      studentId: null,
      sessionYear: null,
      lastLogin: null,
      created_at: now,
      updated_at: now,
    },
    {
      userId: "DEMO_STAFF",
      email: "staff@unihall.demo",
      password: bcrypt.hashSync(staffPassword, 10),
      name: "Demo Staff",
      role: "staff",
      isActive: 1,
      hallId: null,
      studentId: null,
      sessionYear: null,
      lastLogin: null,
      created_at: now,
      updated_at: now,
    },
    {
      userId: "DEMO_EXAM_CONTROLLER",
      email: "examcontroller@unihall.demo",
      password: bcrypt.hashSync(examControllerPassword, 10),
      name: "Demo Exam Controller",
      role: "examcontroller",
      isActive: 1,
      hallId: null,
      studentId: null,
      sessionYear: null,
      lastLogin: null,
      created_at: now,
      updated_at: now,
    },
    {
      userId: "MUH2225013M",
      email: "student@unihall.demo",
      password: bcrypt.hashSync(studentPassword, 10),
      name: "Demo Student",
      role: "student",
      isActive: 1,
      hallId: null,
      studentId: "MUH2225013M",
      sessionYear: null,
      lastLogin: null,
      created_at: now,
      updated_at: now,
    },
  ];
}

function getDemoUsers() {
  if (!cachedUsers) {
    cachedUsers = buildDemoUsers();
  }
  return cachedUsers;
}

function findDemoUserByIdentifier(identifier) {
  const raw = String(identifier || "").trim();
  if (!raw) return null;

  const byEmail = raw.toLowerCase();
  const byUpper = raw.toUpperCase();

  return (
    getDemoUsers().find((u) => String(u.email || "").toLowerCase() === byEmail) ||
    getDemoUsers().find((u) => String(u.userId || "").toUpperCase() === byUpper) ||
    getDemoUsers().find(
      (u) => String(u.studentId || "").toUpperCase() === byUpper
    ) ||
    null
  );
}

function findDemoUserById(userId) {
  const byUpper = String(userId || "").trim().toUpperCase();
  if (!byUpper) return null;
  return (
    getDemoUsers().find((u) => String(u.userId || "").toUpperCase() === byUpper) ||
    null
  );
}

module.exports = {
  isDemoMode,
  getDemoUsers,
  findDemoUserByIdentifier,
  findDemoUserById,
};

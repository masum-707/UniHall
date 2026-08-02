const mysql = require('mysql2/promise')

let pool

function truthyEnv(name) {
  const value = String(process.env[name] || '').trim().toLowerCase()
  return value === '1' || value === 'true' || value === 'yes' || value === 'y'
}

function isDbConfigured() {
  const { DB_HOST, DB_USER, DB_NAME } = process.env
  return Boolean(DB_HOST && DB_USER && DB_NAME)
}

function allowStartWithoutDb() {
  return truthyEnv('DEMO_MODE') || truthyEnv('ALLOW_START_WITHOUT_DB')
}

function getConfig() {
  const {
    DB_HOST,
    DB_PORT,
    DB_USER,
    DB_PASSWORD,
    DB_NAME
  } = process.env

  if (!DB_HOST || !DB_USER || !DB_NAME) {
    const err = new Error('Database is not configured (set DB_HOST, DB_USER, DB_NAME).')
    err.status = 503
    err.code = 'DB_NOT_CONFIGURED'
    throw err
  }

  return {
    host: DB_HOST,
    port: Number(DB_PORT) || 3306,
    user: DB_USER,
    password: DB_PASSWORD || '',
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  }
}

async function initPool() {
  if (!pool) {
    pool = mysql.createPool(getConfig())
  }
  return pool
}

async function testConnection() {
  const currentPool = await initPool()
  const connection = await currentPool.getConnection()
  try {
    await connection.ping()
  } finally {
    connection.release()
  }
}

module.exports = {
  initPool,
  testConnection,
  isDbConfigured,
  allowStartWithoutDb
}

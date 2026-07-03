const pool = require("../config/db");
const bcrypt = require("bcrypt");

// Dashboard Statistics
const getDashboard = async (req, res) => {
  try {
    const users = await pool.query("SELECT COUNT(*) FROM users");
    const stores = await pool.query("SELECT COUNT(*) FROM stores");
    const ratings = await pool.query("SELECT COUNT(*) FROM ratings");

    res.status(200).json({
      totalUsers: Number(users.rows[0].count),
      totalStores: Number(stores.rows[0].count),
      totalRatings: Number(ratings.rows[0].count),
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Add Store
const addStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    await pool.query(
      `INSERT INTO stores(name, email, address, owner_id)
       VALUES($1,$2,$3,$4)`,
      [name, email, address, owner_id]
    );

    res.status(201).json({
      message: "Store Added Successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// List All Stores
const getAllStores = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        stores.id,
        stores.name,
        stores.email,
        stores.address,
        users.name AS owner_name
      FROM stores
      LEFT JOIN users
      ON stores.owner_id = users.id
      ORDER BY stores.id;
    `);

    res.status(200).json(result.rows);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// List All Users
const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        users.id,
        users.name,
        users.email,
        users.address,
        roles.name AS role
      FROM users
      JOIN roles
      ON users.role_id = roles.id
      ORDER BY users.id;
    `);

    res.status(200).json(result.rows);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Search Stores
const searchStores = async (req, res) => {
  try {
    const { keyword } = req.query;

    const result = await pool.query(
      `
      SELECT *
      FROM stores
      WHERE
      name ILIKE $1
      OR email ILIKE $1
      OR address ILIKE $1
      `,
      [`%${keyword}%`]
    );

    res.status(200).json(result.rows);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Search Users
const searchUsers = async (req, res) => {
  try {
    const { keyword } = req.query;

    const result = await pool.query(
      `
      SELECT
        users.id,
        users.name,
        users.email,
        users.address,
        roles.name AS role
      FROM users
      JOIN roles
      ON users.role_id = roles.id
      WHERE
      users.name ILIKE $1
      OR users.email ILIKE $1
      OR users.address ILIKE $1
      ORDER BY users.id;
      `,
      [`%${keyword}%`]
    );

    res.status(200).json(result.rows);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Add Store Owner
const addStoreOwner = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      `INSERT INTO users(name,email,password,address,role_id)
       VALUES($1,$2,$3,$4,$5)`,
      [name, email, hashedPassword, address, 3]
    );

    res.status(201).json({
      message: "Store Owner Added Successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Add User
const addUser = async (req, res) => {
  try {
    const { name, email, password, address, role_id } = req.body;

    // Check if email already exists
    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    await pool.query(
      `INSERT INTO users(name, email, password, address, role_id)
       VALUES($1,$2,$3,$4,$5)`,
      [name, email, hashedPassword, address, role_id]
    );

    res.status(201).json({
      message: "User Added Successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Assign Store Owner
const assignStoreOwner = async (req, res) => {
  try {
    const { store_id, owner_id } = req.body;

    await pool.query(
      `UPDATE stores
       SET owner_id = $1
       WHERE id = $2`,
      [owner_id, store_id]
    );

    res.status(200).json({
      message: "Store Owner Assigned Successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {
  getDashboard,
  addStore,
  getAllStores,
  getAllUsers,
  searchStores,
  searchUsers,
  addStoreOwner,
  assignStoreOwner,
  addUser,
};
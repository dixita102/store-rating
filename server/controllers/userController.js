const pool = require("../config/db");

// Get All Stores with Average Rating
const getStores = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        stores.id,
        stores.name,
        stores.email,
        stores.address,
        COALESCE(ROUND(AVG(ratings.rating), 1), 0) AS average_rating
      FROM stores
      LEFT JOIN ratings
        ON stores.id = ratings.store_id
      GROUP BY stores.id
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

// Submit Rating
const addRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;

    const user_id = req.user.id;

    // Check if user already rated this store
    const existingRating = await pool.query(
      `SELECT * FROM ratings
       WHERE user_id = $1 AND store_id = $2`,
      [user_id, store_id]
    );

    if (existingRating.rows.length > 0) {
      return res.status(400).json({
        message: "You have already rated this store. Please update your rating."
      });
    }

    await pool.query(
      `INSERT INTO ratings(user_id, store_id, rating)
       VALUES($1,$2,$3)`,
      [user_id, store_id, rating]
    );

    res.status(201).json({
      message: "Rating Submitted Successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Update Rating
const updateRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    const result = await pool.query(
      `UPDATE ratings
       SET rating = $1
       WHERE user_id = $2 AND store_id = $3`,
      [rating, user_id, store_id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Rating not found"
      });
    }

    res.status(200).json({
      message: "Rating Updated Successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {
  getStores,
  addRating,
  updateRating,
};
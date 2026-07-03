const pool = require("../config/db");

// Owner Dashboard
const getOwnerDashboard = async (req, res) => {
  try {
    const owner_id = req.user.id;

    const result = await pool.query(
      `
      SELECT
        stores.id,
        stores.name,
        stores.email,
        stores.address,
        COALESCE(ROUND(AVG(ratings.rating), 1), 0) AS average_rating,
        COUNT(ratings.id) AS total_ratings
      FROM stores
      LEFT JOIN ratings
      ON stores.id = ratings.store_id
      WHERE stores.owner_id = $1
      GROUP BY stores.id;
      `,
      [owner_id]
    );

    res.status(200).json(result.rows);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {
  getOwnerDashboard,
};
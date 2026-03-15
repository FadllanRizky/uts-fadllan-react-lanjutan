import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

import pool from "./db.js";
import { verifyToken } from "./middleware/auth.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

/*
========================
REGISTER USER
========================
*/
app.post("/api/register", async (req, res) => {
  try {
    const { gmail, username, password } = req.body;

    const hash = await argon2.hash(password);

    const result = await pool.query(
      `INSERT INTO users (gmail, username, password)
       VALUES ($1,$2,$3)
       RETURNING id, gmail, username`,
      [gmail, username, hash]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json(error);
  }
});

/*
========================
LOGIN USER
========================
*/
app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE username=$1",
      [username]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    const verify = await argon2.verify(user.password, password);

    if (!verify) {
      return res.status(401).json({ message: "Password salah" });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });

  } catch (error) {
    res.status(500).json(error);
  }
});

/*
========================
GET MAHASISWA
(PROTECTED)
========================
*/
app.get("/api/mahasiswa", verifyToken, async (req, res) => {
  try {

    const result = await pool.query(
      "SELECT * FROM mhs_tb ORDER BY id ASC"
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json(error);
  }
});

app.get("/api/mahasiswa/:id", verifyToken, async (req, res) => {
  try {

    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM mhs_tb WHERE id=$1",
      [id]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json(error);
  }
});

/*
========================
CREATE MAHASISWA
========================
*/
app.post("/api/mahasiswa", verifyToken, async (req, res) => {
  try {

    const { name, nim, jurusan, ipk, isactive } = req.body;

    const result = await pool.query(
      `INSERT INTO mhs_tb (name,nim,jurusan,ipk,isactive)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [name, nim, jurusan, ipk, isactive]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json(error);
  }
});

/*
========================
BULK INSERT MAHASISWA
========================
*/
app.post("/api/mahasiswa/bulk", verifyToken, async (req, res) => {

  try {

    const data = req.body;

    const values = [];
    const query = [];

    data.forEach((item, index) => {

      const base = index * 5;

      query.push(
        `($${base + 1},$${base + 2},$${base + 3},$${base + 4},$${base + 5})`
      );

      values.push(
        item.name,
        item.nim,
        item.jurusan,
        item.ipk,
        item.isactive
      );

    });

    const sql = `
      INSERT INTO mhs_tb (name,nim,jurusan,ipk,isactive)
      VALUES ${query.join(",")}
      RETURNING *
    `;

    const result = await pool.query(sql, values);

    res.json(result.rows);

  } catch (error) {
    res.status(500).json(error);
  }

});

/*
========================
UPDATE MAHASISWA
========================
*/
app.put("/api/mahasiswa/:id", verifyToken, async (req, res) => {

  try {

    const { id } = req.params;
    const { name, nim, jurusan, ipk, isactive } = req.body;

    const result = await pool.query(
      `UPDATE mhs_tb
       SET name=$1,nim=$2,jurusan=$3,ipk=$4,isactive=$5
       WHERE id=$6
       RETURNING *`,
      [name, nim, jurusan, ipk, isactive, id]
    );

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json(error);
  }

});

/*
========================
DELETE MAHASISWA
========================
*/
app.delete("/api/mahasiswa/:id", verifyToken, async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      "DELETE FROM mhs_tb WHERE id=$1",
      [id]
    );

    res.json({
      message: "Data berhasil dihapus"
    });

  } catch (error) {
    res.status(500).json(error);
  }

});

/*
========================
SERVER
========================
*/
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
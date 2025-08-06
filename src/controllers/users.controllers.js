import { pool } from "../db.js";

export const getUsers = async (req, res)=>{
    try {
        const { rows } = await pool.query('SELECT * FROM users');
        res.json(rows);
    } catch (error) {
        console.log('Error when getting users', error);
        return res.status(500).json({message: "Internal server error" });
    }
}

export const getUser = async (req, res)=>{
   try {
        const { id } = req.params;
        const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

        if(rows.length === 0){
        return res.status(404).json({ message: "User not found"});
    }
        res.json(rows[0]);
   } catch (error) {
        console.log('Error when getting user', error);
        return res.status(500).json({message: "Internal server error" });
   }
}

export const addUser = async (req, res)=>{
    try {
        const newUser = req.body;
        const { rows } = await pool.query('INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *', [newUser.name, newUser.email]) 
    
        return res.send(rows[0]);
    } catch (error) {
        console.log('Error when adding user', error);
        return res.status(500).json({message: "Internal server error" });
    }
}

export const updateUser = async (req, res)=>{
   try {
        const { id } = req.params;
        const user = req.body;

        const result = await pool.query('UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *', [user.name, user.email, id]);
    
        return res.json(result.rows[0]);
   } catch (error) {
        console.log('Error when updating user', error);
        return res.status(500).json({message: "Internal server error" });
   }
}

export const deleteUser = async (req,res)=>{
   try {
        const { id } = req.params;
        const { rows, rowCount } = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);

        if(rowCount === 0){
            return res.status(404).json({ message: "User not found"});
        }

        return res.json({rows});
   } catch (error) {
        console.log('Error when deleting user', error);
        return res.status(500).json({message: "Internal server error" });
   }
}
import pool from "../config/db.js";

export const getUserRepo = async () => {
    console.log("Executing getUserRepo...");
    const query = "SELECT * FROM users";
    try {
        const result = await pool.query(query);
        console.log("Query result:", result.rows); // Log the rows returned
        return result.rows;
    } catch (error) {
        console.error("Error in getUserRepo:", error.message);
        throw error;
    }
};

export const createUserRepo = async (name, email, password_hash, role) => {
    try {
        console.log("Executing createUserRepo with parameters:", { name, email, password_hash, role });

        // Check if email is unique
        const checkEmailQuery = "SELECT * FROM users WHERE email = $1";
        console.log("Executing query:", checkEmailQuery, "with parameter:", email);
        const is_unique_email = await pool.query(checkEmailQuery, [email]);
        console.log("Email check result:", is_unique_email.rows);

        if (is_unique_email.rows.length > 0) {
            throw new Error("Email already exists");
        } else {
            const insertQuery =
                "INSERT INTO public.users(name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, created_at;";
            const values = [name, email, password_hash, role];
            console.log("Executing query:", insertQuery, "with values:", values);
            const result = await pool.query(insertQuery, values);
            console.log("Insert result:", result.rows);
            return result.rows[0]; // Return the first row of the result
        }
    } catch (error) {
        console.error("Error in createUserRepo:", error.message);
        throw error;
    }
};

export const getUserByEmail = async (email) => {
    try {
        console.log("Executing getUserByEmail with parameter:", email);
        const query = "SELECT * FROM users WHERE email = $1";
        const result = await pool.query(query, [email]);
        console.log("Query result:", result.rows);
        return result.rows[0]; // Return the first user if found
    } catch (error) {
        console.error("Error in getUserByEmail:", error.message);
        throw error;
    }
};

export const getUserById = async (id) => {
    try {
        console.log("Executing getUserById with parameter:", id);
        const query = "SELECT count(*) FROM users WHERE id = $1";
        const result = await pool.query(query, [id]);
        console.log("Query result:", result.rows);
        return result.rows[0].count; // Return the first user if found
    } catch (error) {
        console.error("Error in getUserById:", error.message);
        throw error;
    }
};
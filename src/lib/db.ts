import mysql from "mysql2/promise";

export const db = mysql.createPool({
  // host: "localhost",
  // user: "root",
  // password: "",
  // database: "apvex",
  host: "localhost",
  user: "u797463498_aspiredb5",
  password: "Pa88word",
  database: "u797463498_aspiredb5",
});

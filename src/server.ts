import express, { urlencoded, type Application, type Request, type Response } from 'express'
import {Pool} from "pg"

const app: Application = express()
const port = 3000

app.use(express.json())
app.use(express.text())
app.use(express.urlencoded({extended:true}))

const pool = new Pool({
  connectionString :"postgresql://neondb_owner:npg_B1tG9RqcYZpK@ep-falling-credit-aps5381g.c-7.us-east-1.aws.neon.tech/neondb?sslmode=require"
})

const initDB =async()=>{
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name VARCHAR(20),
      email VARCHAR(20) NOT NULL,
      password VARCHAR(20) NOT NULL,
      role VARCHAR(20) ,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
      )
      `)

      console.log("database connected");
    
  } catch (error) {
    console.log(error);
  }
}
initDB()

app.get('/', (req : Request, res: Response) => {
  res.status(200).json({
    "message" : "WELCOME TO DEV PULSE",
    "author" : "DEV PULSE"
  })
})
app.post('/users',(req:Request, res: Response)=>{
  const body = req.body;


})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
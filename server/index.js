import app from "./src/app.js"; 
import dotenv from "dotenv"

dotenv.config() // Incializando las variables de mi entorno

const PORT = process.env.PORT; // Traigo la variable del puerto de mi entorno

app.listen(PORT, () =>{
    console.log(`Servidor corriendo en puerto ${PORT}`)
})

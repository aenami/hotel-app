// -----------Importando librerias y modulos
import express from "express"
import path from "path"
import cors from "cors"
const app = express()

// -----------Importando rutas





// -----------Settings de nuestro backend----
app.set('case sensitive Routing', true)
app.set('appName', 'Express app')
app.set('port', 3000)



// ----------MIDDLEWARES-------------
app.use(cors({
    origin: "http://localhost:5173"
})) // Middleware para que el backend acepte peticiones provenientes de react
app.use(express.json()) // Entiende respuestas en formato json
app.use(express.urlencoded({extended: false})) // Entiende los datos que vengan del formulario



// -----------Creando las rutas-----------
app.get("/api/health", (req, res) =>{
    res.json({ message: "API Funcinando correctamente :)"})
})




// ---------- RUTA por default a la que llegara una peticion que no encuentre una ruta ya creada



export default app
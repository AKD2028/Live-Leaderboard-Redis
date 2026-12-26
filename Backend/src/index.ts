import 'dotenv/config'
import app from "./app.js";
import { PORT } from './constants.js';

app.listen(PORT,()=>{
    console.log(`App listening on http://localhost:${PORT}`)
})
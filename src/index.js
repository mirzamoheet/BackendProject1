import dotenv from "dotenv";
import dataBaseConnection from "./db/index.js"; 
dotenv.config();



dataBaseConnection()
.then( () => { 

    app.on("error", ()=>{
        console.error("Error occurred while connecting database:", error);
    })


    app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
    });
    
})
.catch( (error) => {
    console.error("Error starting the server:", error);
});

import app from "./app.js";

app.listen(process.env.PORT , ()=>{
    console.log("Listening to port number : ", process.env.PORT);
})
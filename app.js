import express from "express";
import postRouter from "./routers/postRouter.js"
import routeNotFound from "./middleWares/routeNotFound.js";
import handleError from "./middleWares/routeHandleError.js";

const app = express();
const port = 3000;

app.use(express.static("public"));

// rotta di base
app.get("/", (req, res) => {
  const response = {
    message: "Benvenuti nel Server del mio blog",
  };
  res.json(response);
});


app.use("/posts", postRouter);

app.use(routeNotFound)

app.use(handleError);

app.listen(port, () => {
  console.log(`The server is listening on port ${port}`);
});

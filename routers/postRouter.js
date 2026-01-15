import express from "express";
const router = express.Router();
import posts  from "../postData.js";
import postController from "../controllers/postController.js";
import checkPostExist from "../middleWares/checkPostExist.js";


// INDEX
router.get("/", postController.index)


// SHOW
router.get("/:id", checkPostExist, postController.show)


// STORE
router.post("/", postController.store)


// UPDATE
router.put("/:id", checkPostExist, postController.update)


// MODIFY
router.patch("/:id", postController.modify)


// DESTROY
router.delete("/:id", checkPostExist, postController.destroy)


export default router;
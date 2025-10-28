import { Router } from "express";
import todoControllers from "./todo.controllers";

const todoRoutes = Router();

todoRoutes.get("/get-all", todoControllers.getAllData);
todoRoutes.post("/post", todoControllers.postData);
todoRoutes.patch("/patch/:id", todoControllers.patchData);
todoRoutes.put("/put/:id", todoControllers.putData);
todoRoutes.delete("/delete/:id", todoControllers.deleteData);

export default todoRoutes;

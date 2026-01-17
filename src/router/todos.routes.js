const {Router} = require("express");
const todoController = require("../controller/todo.controller");
const todosValidator = require("../utils/todos.validator");

const todosRouter = Router();

todosRouter.post("/create", todosValidator, todoController.CREATE_TODO);
todosRouter.get("/all",todoController.GET_TODOS);
todosRouter.route("/:id")
.put(todoController.UPDATE_TODO)
.delete(todoController.DELETE_TODO)

module.exports = todosRouter;
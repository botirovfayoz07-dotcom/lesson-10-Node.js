const { globalError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");

module.exports = {
    async CREATE_TODO(req, res){
        try{
            let newTodo = req.body;
            let todos = await readDb("todos");
            
            let checkTodo = todos.some((t)=>t.title == newTodo.title)
            if(checkTodo) throw new ClientError("Todo already exists", 400);

            newTodo = {
                id: todos.length ? todos.at(-1).id + 1 : 1,
                ...newTodo,
                createAt: new Date().toLocaleString()
            }
            todos.push(newTodo);

            await writeDb("todos", todos);

            // let accessToken = jwtService.createToken({todo_id: newTodo.id})
            return res.status(201).json({massage: "Todo succesfully created", status:201})
        }catch(err){
            return globalError(err, res);
        }
    },
    async GET_TODOS(req, res){
        try{
            let todos = await readDb("todos")
            return res.json(todos)
        }catch(err){
            return globalError(err, res);
        }
    },
    async DELETE_TODO(req, res){

        try{
        let {id} = req.params;
        
        let todos = await readDb("todos");
        
        let findTodo = todos.find((t) => t.id == id);
        
        if(!findTodo) return res.status(404).json({massage: "Todo not found", status:404});
        todos.splice(0, 1);
        
        await writeDb("todos", todos);
        
        return res.json({massage: "Todo succesfully deleted", status:200});

        }catch(err){
            return globalError(err, res);
        }
    },
    async UPDATE_TODO(req, res){

        try{
        let {id} = req.params;
        
        let todos = await readDb("todos");
        
        let idx = todos.findIndex((t) => t.id == id);
        
        todos[idx] = {...todos[idx], ...req.body};
        
        await writeDb("todos", todos);
        
        return res.json({massage:"Todo succesfully updated", status: 200})

        }catch(err){
            return globalError(err, res);
        }
    }
}
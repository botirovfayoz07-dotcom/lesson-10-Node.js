const { globalError, ClientError } = require("shokhijakhon-error-handler")

let emailRegex = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;


module.exports = (req, res, next) => {
    try{
        let newUser = req.body;
        if(!newUser.email) throw new ClientError("Email is required !", 400);
        if(!emailRegex.test(newUser.email)) throw new ClientError("Email is not valid !", 400)
        if(!newUser.password) throw new ClientError("Password is required !", 400);
        next()
    }catch(err){
        return globalError(err, res);
    }
}
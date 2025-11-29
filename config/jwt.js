const jwt = require("jsonwebtoken");
function genrateToken(user){
    return jwt.sign(
        {id:user.id, role: user.role, name: user.name },

        process.env.JWT_SECRET, 
        {expiresIn: "1h"}
    );
}
module.exports = genrateToken;
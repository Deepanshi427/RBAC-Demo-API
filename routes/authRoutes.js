const express = require("express");
const router = express.Router();
const users = require("../data/users");
const genrateToken= require("../config/jwt");
const auth = require("../middleware/auth");
const authorize = require("../middleware/role");


router.post("/login", (req, res) =>{
    const {id} = req.body;
    const user = users.find((u) => u.id === id);
    if(!user) return res.status(404).json({message: "User not found"});

    const token = genrateToken(user);

    res.json({

        message:"Login Success",
        token,
        role:user.role
    });
});


router.get("/admin", auth, authorize(["admin"]), (req, res) =>{
    res.send("Welcoome Admin. Sensitive admin data."); 
});

router.get("/recruiter", auth, authorize(["recruiter", "admin"]),(req, res) =>{
    res.send("Recruiter dashboard. welcome!");
});

router.get("/profile", auth , (req, res) =>{
    res.json({
        message:"Your Profile",
        user: req.user
    });
});

module.exports = router;
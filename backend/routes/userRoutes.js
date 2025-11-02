const express=require("express");
const {registerUser, markQuestionSolved, getUserData,loginUser }=require("../controllers/userController");
const router=express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.patch("/mark-solved",markQuestionSolved);
router.get("/:id",getUserData);

module.exports=router;
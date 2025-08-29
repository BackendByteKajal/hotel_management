const express =require('express');
const router=express.Router();
const personRoutes=require("./personRoutes");
const menuRoutes=require('./menuRoutes');



function Router()
{
    return {personRoutes,menuRoutes}
}

module.exports=Router;


// try to optimized but not works

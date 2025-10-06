const express=require("express")
const router=express.Router()
const gunController=require('../controller/gunController')

router.get("/getAllGuns",gunController.get)
router.post("/addGun",gunController.add)
router.put("/updateGun/:id",gunController.update)
router.delete("/deleteGun/:id",gunController.deleted)

module.exports=router 
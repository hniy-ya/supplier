import express from "express";
import { addShop, createProduct, getbarcode } from "../controller/shopController.js";

const router=express.Router();

router.post('/create',addShop);
router.get('/scan/:qrcode',getbarcode);
router.post('/product',createProduct)

export default router;
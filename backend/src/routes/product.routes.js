import { Router } from "express";

import { addProduct, getAllProducts, getProductById } from "../controllers/product.controller.js";


const router = Router();

router.route("/add-product").post(addProduct);

router.route("/our-products").get(getAllProducts);

router.route("/product/:id").get(getProductById);

export default router;
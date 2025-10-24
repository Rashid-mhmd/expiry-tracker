import express from 'express'
import { createProduct,listProducts,expiring,deleteProduct } from '../controllers/productController.js'
import auth from '../middleware/auth.js';

const router = express.Router();

router.use(auth)

router.post('/',createProduct);
router.get('/',listProducts);
router.get('/expiring',expiring);
router.delete('/:id',deleteProduct);


export default router;
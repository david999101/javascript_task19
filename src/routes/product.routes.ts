import { Router, Request, Response } from 'express';
import * as productService from '../services/product.service';
import { validateProduct } from '../validations/product.validation';
import { checkAdminRole } from '../middlewares/admin.middleware';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
    try {
        const products = await productService.getAllProducts();
        res.json(products);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id', async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        
        if (!product) {
            return res.status(404).json({ message: 'პროდუქტი ვერ მოიძებნა' });
        }
        
        res.json(product);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', validateProduct, async (req: Request, res: Response) => {
    try {
        const newProduct = await productService.createProduct(req.body);
        res.status(201).json(newProduct);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.put('/:id', checkAdminRole, validateProduct, async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const updatedProduct = await productService.updateProduct(id, req.body);
        
        if (!updatedProduct) {
            return res.status(404).json({ message: 'პროდუქტი ვერ მოიძებნა' });
        }
        
        res.json(updatedProduct);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', checkAdminRole, async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const deletedProduct = await productService.deleteProduct(id);
        
        if (!deletedProduct) {
            return res.status(404).json({ message: 'პროდუქტი ვერ მოიძებნა' });
        }
        
        res.json({ message: 'პროდუქტი წარმატებით წაიშალა!' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
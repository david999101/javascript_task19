import { Product, IProduct } from '../models/product.model';

export const getAllProducts = async () => {
    return await Product.find();
};

export const getProductById = async (id: string) => {
    return await Product.findById(id);
};

export const createProduct = async (productData: Partial<IProduct>) => {
    const newProduct = new Product(productData);
    return await newProduct.save();
};

export const updateProduct = async (id: string, productData: Partial<IProduct>) => {
    return await Product.findByIdAndUpdate(id, productData, { new: true });
};

export const deleteProduct = async (id: string) => {
    return await Product.findByIdAndDelete(id);
};
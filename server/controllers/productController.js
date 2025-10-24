import Product from "../models/Product.js";


export async function createProduct(req, res) {

    try {
        const { name, description, expiryDate } = req.body;

        if (!name || !expiryDate) return res.status(400).json({ message: 'Name and ExpiryDate are required' })

        const newProduct = new Product({
            user: req.user.id,
            name,
            description: description || 'No description provided',
            expiryDate: new Date(expiryDate)
        })

        await newProduct.save();
        res.status(201).json({
            message: 'Product Created', product: {
                id: newProduct._id,
                name: newProduct.name,
                description: newProduct.description,
                expiryDate: newProduct.expiryDate
            }
        })
    } catch (error) {
        res.status(500).json({ message: 'Server Error' })
    }
}


export async function listProducts(req, res) {
    try {
        const products = await Product.find({ user: req.user.id }).sort({ expiryDate: 1 })

        if (products.length === 0) return res.json({ message: 'No products found' })

        res.status(200).json(products)
    } catch (error) {
        res.status(500).json({ message: 'Server Error' })
    }
}


export async function expiring(req, res) {

    try {

        const days = parseInt(req.query.days || '7', 10);
        const today = new Date();
        const future = new Date();

        future.setDate(today.getDate() + days);

        const items = await Product.find({
            user: req.user.id,
            expiryDate: { $gte: today, $lte: future }
        }).sort({ expiryDate: 1 });

        res.json({ items })
    } catch (error) {
        console.log(error);

        res.status(500).json({ message: 'Server Error' })
    }
}

export async function deleteProduct(req, res) {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete({ _id: id, user: req.user.id });

        if (!product) return res.status(404).json({ message: 'Not found' })

        res.json({ message: 'Deleted' })
    } catch (error) {
        console.log(error);
        res.json({ message: 'Server Error' })

    }
}
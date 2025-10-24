import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET_KEY, { expiresIn: '7d' });

export async function register(req, res) {

    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) return res.status(400).json({ message: 'Provide Name,Email,Password' })

        const checkExist = await User.findOne({ email })
        if (checkExist) return res.status(400).json({ message: 'Email already registered' })

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({ name, email, password: hashedPassword })

        await newUser.save()
        const token = createToken(newUser._id)
        res.status(201).json({ token, user: newUser })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server Error' })

    }

}

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) return res.status(400).json({ message: 'Provide Email and Password' })

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid Credentials' })

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials' })

        const token = createToken(user._id)
        res.json({ token, user: { id: user._id, name: user.name, email: user.email } })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Server Error' })

    }
}
import jwt from 'jsonwebtoken'

export default function auth (req,res,next){
     
    const header = req.headers.authorization;
    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({message:'No Token,authorization denied'})
    }

    const token = header.split(' ')[1];
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user = { id:decoded.id };
        next();
    } catch (error) {
        return res.status(401).json({message:'Token is not valid'})
    }
}
import jwt from "jsonwebtoken";

const userAuth = (req, res, next) => {
    const token = req.header("token");
    if (!token) {
        return res.json({ success: false, message: "Not authorized, Login Again" });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        if(tokenDecode.id){
            req.body.userId = tokenDecode.id;
        }
        else{
            return res.json({ success: false, message: "Not authorized, Login Again" });
        }

        next();
    } catch (error) {
        res.status(401).json({ success: false, message: "Invalid token" });
    }

}
export default userAuth;

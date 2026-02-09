// 🐨 Todo: Exercise #5
// สร้าง Middleware ขึ้นมา 1 อันชื่อ Function ว่า `protect`
// เพื่อเอาไว้ตรวจสอบว่า Client แนบ Token มาใน Header ของ Request หรือไม่
const protect = (req, res, next) => {
    const token = req.headers.authorization;
    if(!token) {
        return res.status(401).json({ "message": "Token has invalid format" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if(!decoded) {
        return res.status(401).json({ "message": "Token is invalid" });
    }
    req.user = decoded;
    next();
}
export default protect;
import bcrypt from  "bcrypt";
import jwt from "jsonwebtoken";


//======================================
//password helpers
//======================================

export const hashPassword = async(password)=>{
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password,salt);
};

export const comparePassword = async(password,hashPassword)=>{
    return await bcrypt.compare(password,hashPassword);
};


//======================================
//token helpers
//======================================

export const generateToken = (userId,role)=>{
    return jwt.sign(
        {userId,role},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    );
 
};
import { Request, Response , NextFunction } from "express";
import { AppError } from "../types/item.types";

export const requireStudentHeader = (req: Request, _res: Response, next: NextFunction): void =>{
    const studentID = req.header('x-student-id');
    if (!studentID || studentID.trim().length == 0) {
        return next(new AppError('Missing require header: x-student-id', 401));
    }
    next();
}
export const validateNewItem = (req: Request, _res: Response, next: NextFunction): void => {
    const {name , price } = req.body;
    const errors: string[] = [];

    if (typeof name != 'string' || name.trim().length<2) {
        errors.push('Field "name" must be a string with at least 2 characters ');
    }
    if (typeof price !== 'number' || Number.isNaN(price) || price <= 0){
        errors.push('Field "price" must be a positive number');
    }
    if(errors.length > 0) {
        return next(new AppError(errors.join('; '),400));
    }
    next();
}
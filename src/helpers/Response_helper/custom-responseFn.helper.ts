
import { Response } from "express";

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T; 
}

const AppResponse = <T>(
    res: Response,
    statusCode: number,
    resMessage: string,
    resData?: T
) => {
    const response: ApiResponse<T> = {
        success: true,
        message: resMessage,
        ...(resData !== undefined && { data: resData })
    };

    return res.status(statusCode).json(response);
};

export default AppResponse ;

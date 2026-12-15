class AppError extends Error {
    statusCode:number;
    errorMessage:string;
    
    constructor(statusCode:number,errorMessage:string){
        super(errorMessage);
        this.statusCode = statusCode,
        this.errorMessage = errorMessage,
        this.name = "AppError";
        Error.captureStackTrace(this,this.constructor);
    }
}

export default AppError 
export const errorHandler=(err,req,res,next)=>{

    console.error(err.stack); 

    let statusCode=err.statusCode || 500;
    let message=err.message || 'Server Error';

    if (err.name === "CastError" || err.kind === "ObjectId"){
        statusCode=404;
        message='Resource not found with that formatting';
        return res.status(statusCode).json({
            success:false,
            message
        });
    }


    if (err.code === 11000){
        statusCode=400;
        message='Duplicate field value entered';
        return res.status(statusCode).json({
            success:false,
            message
        });
    }

    if (err.name === 'ValidationError'){
        statusCode=400;
        message=Object.values(err.errors).map(val=>val.message).join(', ');
        return res.status(statusCode).json({
            success:false,
            message
        });
    }

    return res.status(statusCode).json({
        success:false,
        message
    });


};


const {rateLimit} = require('express-rate-limit')

const limiter = rateLimit({
    windowMs: 5 * 60 * 1000, //in ms
    limit: 5,//limit of requests
    handler:(req,res,next)=>{
        console.log("hit...")
        return next( new Error('Too many requests. Please try again later.'))
    }
})

module.exports = limiter;
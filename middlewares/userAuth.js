validateAPI = '40286'

const auth = (req, res, next)=>{
    const key = req.headers['x-api-key'] 

    if(key==undefined){
        res.status(500).json({
            msg: "Not Authorize"
        })
        return
    }
    else if(key != validateAPI){
        res.status(500).json({
            msg: "Not valid API key"
        })
        return
    }
    next()
}

module.exports = auth
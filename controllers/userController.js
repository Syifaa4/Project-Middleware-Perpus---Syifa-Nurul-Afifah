//user controller
const userModel = require('../models/userModel')

const getAllBooks = async(req, res) =>{
    try{
        const books = await userModel.getAllBooks()
        res.json(books)
    }
    catch (error) {
        res.status(500).json(
            {
                message : "Error Get All Book",
                status : 500
            }
        )
    }
}

const getBookByCode = async (req, res)=>{
    try{
        const book = await userModel.getBookByCode(req.params.code);

        if (!book) {
            return res.status(404).json(
            {
                message : "Data Not Found"
            })
        }
        res.json(book)
    }catch (error) {
        res.status(500).json({message:error})
    }
}

const addBook = async (req, res)=>{
    const {kode, judul, pengarang, penerbit} = req.body
    let isKode = true
    let isJudul=true
    let msg= ""
    if(!kode){
        msg = msg + "Kode Wajib diisi\n"
        isKode = false
       
    }
    if(!judul){
        msg = msg + "Judul Wajib diisi\n"
        isJudul = false
    }
    if(isKode && isJudul){
        try{
            const affected = await userModel.addBook(req.body)
            if(affected==1){
                res.status(200).json({
                    msg: "insert Succesfully",
                    data: {...req.body}
                })
            }
        }catch (error) {
                res.status(400).json({
                message:error
            })
        }
    }
    else{
        res.status(400).json({msg:msg})
    }
}

const delBook = async(req, res)=>{
    try{
        const result = await userModel.delBook(req.params.code)
        if (result==1) {
            res.status(200).json({msg:"Delete is Succesfull"})
        }
        else{
            res.status(400).json({msg:"Failed"})
        }
    }catch (error){
        res.status(400).json({msg:error})
    }
}

const updateBook = async(req, res)=>{
    try{
        const kode = req.params.code
        const { judul, pengarang, penerbit} = req.body
        const book = {kode, judul, pengarang, penerbit}
        const affected = await userModel.updateBook(book)
        if (affected == 1) {
            res.status(200).json({ msg: "Update Success", data: book })
        }
        else{
            res.status(400).json({ msg: "Update Failed" })

        }

    }catch (error){
        res.status(400).json({msg:error})
    }
}

module.exports = {getAllBooks, getBookByCode, addBook, delBook, updateBook}
      
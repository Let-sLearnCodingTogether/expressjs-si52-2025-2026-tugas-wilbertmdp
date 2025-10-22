import express from "express"
import mongoose from "mongoose"

const LinkSchema = new mongoose.Schema(
    {
        Title : {
            type : String,
            trim : true,
            required : [true, "isi nama lengkap Mahasiswa"]
        },
        Url : {
            type : String,
            trim : true,
            required : [true, "isi nomor pokok mahasiswa"]
        },
        Description : {
            type : String,
            trim : true,
            required : [true, "Prodi wajib di isi"]
        },
    },
    {
        timestamps : true
    }
)

const LinkModel = new mongoose.model("LinkFavorite", LinkSchema)

export default LinkModel
import LinkModel from "../models/LinkSchema.js"


export const ShowLink = async (req, res) => {
    try{
        const data = await LinkModel.find({})

        res.status(201).json({
            message : "list Link Favorite",
            data : data
        })

    }catch(error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}

export const createLink = async (req, res) => {
    try{
        const request = req.body

        const response = await LinkModel.create({
            Title : request.Title,
            Url : request.Url,
            Description : request.Description
        })

        res.status(201).json({
            message : "Link Favorite berhasil di buat",
            data : response
        })

    }catch (error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}

export const updateLink = async (req, res) => {
    try{
        const id = req.params?.id
        const request = req.body
        if (!id) {
            return res.status(500).json({
                message: "id tidak ditemukan",
                data: null
            })
        }

        const response = await LinkModel.findByIdAndUpdate(id, {
            Title : request.Title,
            Url : request.Url,
            Description : request.Description
        })

        if (response) {
            return res.status(201).json({
            message : "Data Link berhasil diupdate",
            data : null
            })
        }

    }catch (error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}

export const deleteLink = async (req, res) => {
    try{
        const id = req.params.id
        if (!id) {
            return res.status(500).json({
                message: "id tidak ditemukan",
                data: null
            })
        }

        const response = await LinkModel.findByIdAndDelete(id)

        if (response) {
            return res.status(201).json({
            message : "Link berhasil dihapus",
            data : null
            })
        }

    }catch (error){
        res.status(500).json({
            message : error.message,
            data : null
        })
    }
}
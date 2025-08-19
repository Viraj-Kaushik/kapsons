import mongoose, {Schema} from "mongoose";

const ProductSchema = new Schema( {

    name: {
        type: String,
        required: true
    },
    // id:{
    //     type: String,
    //     required: true
    // },
    imageLink : {
        type: String,
    },
    category : {
        type: String,
    },
    description : {
        type: String,
    },
    phase : {
        type: String,
    },
    voltage : {
        type: String,
    },
    ampere : {
        type: String,
    },
    brand : {
        type: String,
    },
    minOrder : {
        type: String,
    },
    additionalInfo : {
        type: String,
    },

} )

const Product = new mongoose.model("Product", ProductSchema);

export {Product};
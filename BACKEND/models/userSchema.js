import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        minLength: [3, "Username must contain atleast 3 characters"],
        maxLength: [40, "Username cannot exceed 40 characters"]
    },
    password: {
        type: String,
        selected: false,
        minLength: [8, "Password must contain atleast 8 characters"],

    },

    email : {
        type : String,
    },

    address: String,

    phone: {
        type: Number,
        selected: false,
        minLength: [10, "Phone number must contain exact 10 digits"],
        maxLength: [10, "Phone number must contain exact 10 digits"],
    },

    profileImage: {
        public_id: { // public id and url will come from cloudinary
            type: String,
            required: true,
        },
        url: {
            type: String,
            required: true,
        },
    }
});

import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
    user: String;
    orderNumber: Number;
    status: Number;
    goods: object;
    orderDate: Date;
}

const orderSchema: Schema<IOrder> = new Schema({
    user:{
        type: String,
        required: true
    },
    orderNumber: {
        type: Number,
        required: true
    },
    status: {
        type: Number,
        required: true,
        default: 4444
    },
    goods: {
        type: Object,
        required: true
    },
    orderDate: {
        type: Date,
        required: true,
        default: Date.now
    }
});
export default mongoose.model("Order", orderSchema);
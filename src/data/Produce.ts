import mongoose from 'mongoose';
import {Schema} from 'mongoose';

const produceSchema = new Schema({
    name: { 
        type: String, 
        required: true 
    },
    price: { type: Number, default: 0 },
    stock: { type: String, default: 0 }
});

export default mongoose.model('Produce', produceSchema);

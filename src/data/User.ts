import mongoose from 'mongoose';
import { Schema } from 'mongoose';

export interface IUser {
  username: string;
  roles: {
    User: number;
    Editor?: number;
    Admin?: number;
  };
  password: string;
  refreshToken?: string;
}

const userSchema = new Schema<IUser>({
  username: {
    type: String,
    required: true
  },
  roles: {
    User: {
        type: Number,
        default: 2001
    },
    Editor: Number,
    Admin: Number
  },
  password: {
    type: String,
    required: true
  },
  refreshToken: String
});

export default mongoose.model('User', userSchema);
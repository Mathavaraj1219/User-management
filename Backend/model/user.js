import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name:String,
    city:String
});

const User = mongoose.model('User', userSchema);

export default User;
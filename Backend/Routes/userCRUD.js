import { Router } from 'express';
const router = Router();
import User from '../model/user.js';

router.get('/', async(req,res) =>{
    try{
        const user = await User.find();
        res.status(200).json(user);
    }catch(err){
        res.status(500).json({message : err.message});
    }
});

router.post('/',async(req,res)=>{
    try{
        const newUser = new User(req.body);
        const saved = await newUser.save();
        res.status(201).json(saved);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.put('/:id',async(req,res)=>{
    try{
        const updateData = await User.findByIdAndUpdate(req.params.id,req.body);
        if(!updateData){
            res.status(404).json({error:"User not found and update"});
        }
        res.status(200).json({message:"User data Updated"})
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

router.delete('/:id',async(req,res)=>{
    try{
        const deleteData = await User.findByIdAndDelete(req.params.id);
        if(!deleteData){
            res.status(404).json({error:"User not found"});
        }
        res.status(200).json({message:"User data Deleted"})
    }catch(err){
        res.status(500).json({message:err.message});
    }
});

export default router; 
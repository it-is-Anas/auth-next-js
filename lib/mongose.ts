import mongoose from "mongoose";


export let mongose:any= null;

export const dbConnect = ()=>{
    if(!mongose){
        try{
            mongose = mongoose.connect('mongodb://localhost:8080/');
            console.log('Conected to DB');
        }catch(err){
            console.log(err);
        };
    }
    return mongose;
};


export default dbConnect;
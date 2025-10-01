'use server';

import { redirect } from "next/navigation";

import User from '@/lib/models/user';

const createUserAction = async(prevState: any,formData: FormData)=>{
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /[0-9]{8,}/;

    if(!emailRegex.test(email)){
        return {
            error: 'Email is not valid',
            email,
            password,
        };
    }
    
    if(!passwordRegex.test(password)){
        return {
            error: 'password is not valid',
            email,
            password,
        };
    }


    let checkUser=[];
    try{
        checkUser = await  User.find({ email: email });
        console.log(checkUser);
    }catch(err){
        console.log(err);
    }

    if(checkUser?.length){
        return {
            error :'This email is already exist',
            email,
            password,
        };
    }

    try{
        const newUser = await User.create({
            email,
            password
        });
    }catch(err){
        console.log(err);
    }

    return { success: true }; 
};

export default createUserAction;
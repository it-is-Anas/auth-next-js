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

    try{
        const newUser = await User.create({
            email: 'Anas@gmail.com',
            password: '12345678'
        });
        console.log(newUser);
    }catch(err){
        console.log(err);
    }

    return { success: true }; 
};

export default createUserAction;
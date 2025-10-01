'use client';
import Image from "next/image";
import signImg from '@/public/sgin-image.png';
import createUserAction from "@/Actions/createUser";
import FormBtn from "@/components/form-btn/form-btn";
import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUp() {
  
  const [state,formAction] = useActionState(createUserAction,{}); 

  const router = useRouter();
  
  useEffect(() => {
    if (state?.success) {
      router.push('/home');
    }
  }, [state, router]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  return (
      <div className="w-[100vw] h-[100vh] grid grid-cols-[40%_60%]">
        <div className="w-[100%] h-[100%] flex justify-end items-center ">
          <Image src={signImg} alt='sign up image' width='400' height='400' />
        </div>
        <form action={formAction} className="w-[100%] h-[100%] flex flex-col items-center justify-center ">
          <h1 className="font-[700] text-[1.7em] p-[10px]">Sign Up</h1>
          <p className="font-[600] text-[1em] px-[10px]">Welcome to auth-app</p>
          <div className="">
            <div className="w-[100%] p-[10px] flex flex-col justify-center items-center">
              <label htmlFor="email" className="font-[700] text-[1em] my-[5px] mr-[auto]">Email</label>
              <input value={email} onChange={(e)=>setEmail(e.target.value)} name='email' required type="text" id='email' className="mx-[auto] bg-[#eee] w-[15em] px-[10px] py-[5px] m-[5px] rounded-[4px]" placeholder="john@example.com" />
            </div>
            <div className="w-[100%] p-[10px] flex flex-col justify-center items-center">
              <label htmlFor="email" className="font-[700] text-[1em] my-[5px] mr-[auto]">password</label>
              <input value={password} onChange={(e)=>setPassword(e.target.value)} name='password' required type="text" id='email' className="mx-[auto] bg-[#eee] w-[15em] px-[10px] py-[5px] m-[5px] rounded-[4px]" placeholder="********" />
            </div>
            <FormBtn />
            {
              state?.error??
              <p className="text-[red] text-center">{ state?.error }</p>
            }
          </div>
        </form>
      </div>   
  );
}

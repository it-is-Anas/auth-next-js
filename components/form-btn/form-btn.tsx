'use client';

import { useFormStatus } from "react-dom";

export default function FormBtn(){
    const status = useFormStatus();
    if(status.pending){
        return <button disabled className="bg-[royalblue] text-[#f2f2f2] cursor-pointer font-[600] block py-[5px] mx-[auto] my-[5px] rounded-[5px] px-[10px]">loading ...</button>;
    }
    return (
        <button className="bg-[royalblue] text-[#f2f2f2] cursor-pointer font-[600] block py-[5px] mx-[auto] my-[5px] rounded-[5px] px-[10px]">Sign Up</button>
    );
}
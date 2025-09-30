import Image from "next/image";
import signImg from '@/public/sgin-image.png';


export default function SignUp() {
  return (
      <div className="w-[100vw] h-[100vh] grid grid-cols-[40%_60%]">
        <div className="w-[100%] h-[100%] flex justify-end items-center ">
          <Image src={signImg} alt='sign up image' width='400' height='400' />
        </div>
        <form className="w-[100%] h-[100%] flex flex-col items-center justify-center ">
          <h1 className="font-[700] text-[1.7em] p-[10px]">Sign Up</h1>
          <p className="font-[600] text-[1em] px-[10px]">Welcome to auth-app</p>
          <div className="">
            <div className="w-[100%] p-[10px] flex flex-col justify-center items-center">
              <label htmlFor="email" className="font-[700] text-[1em] my-[5px] mr-[auto]">Email</label>
              <input type="text" id='email' className="mx-[auto] bg-[#eee] w-[15em] px-[10px] py-[5px] m-[5px] rounded-[4px]" placeholder="john@example.com" />
            </div>
            <div className="w-[100%] p-[10px] flex flex-col justify-center items-center">
              <label htmlFor="email" className="font-[700] text-[1em] my-[5px] mr-[auto]">password</label>
              <input type="text" id='email' className="mx-[auto] bg-[#eee] w-[15em] px-[10px] py-[5px] m-[5px] rounded-[4px]" placeholder="********" />
            </div>
            <button className="bg-[gray] text-[#f2f2f2] cursor-pointer font-[600] block py-[5px] mx-[auto] my-[5px] rounded-[5px] px-[10px]">Sign Up</button>
          <p className="text-[red] text-center">some error happend</p>
          </div>
        </form>
      </div>   
  );
}

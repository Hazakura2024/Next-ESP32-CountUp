'use client';
import Image from "next/image";

export default function Home() {

  const onClickButton = () => {
    
  }

  return (
    <div className="">
      <header className="flex items-center justify-between h-16 px-4 bg-blue-500">
        <h1 className="text-white font-bold text-[24px]">CountUp!</h1>
      </header>
      <main className="flex flex-col gap-4 items-center justify-center pt-20">
        <h1 className="font-bold text-[24px]">
          ボタンを押してください
        </h1>
        <button className="bg-green-500 h-16 w-48 rounded-lg shadow-sm active:scale-95 hover:bg-green-400" onClick={onClickButton}>
          <h1 className="text-white font-bold">カウントアップ</h1>
        </button>
      </main>
    </div>
  );
}

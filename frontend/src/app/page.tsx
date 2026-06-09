'use client';
import Image from "next/image";
import { useState } from "react";

export default function Home() {

  const [isSending, setIsSending] = useState(false);
  const onClickIncrement = async () => {
    if (isSending) return;
    setIsSending(true);
    try {
      const res = await fetch('http://localhost:3001/esp32/increment', {
        method: 'POST',
      });
      const data = await res.json();
      console.log(data);
    } catch (error) {
      alert("エラー: "+ error);
    } finally {
      setIsSending(false);
    }
    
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
        <button disabled={isSending} className="bg-green-500 h-16 w-48 rounded-lg shadow-sm active:scale-95 hover:bg-green-400 disabled:bg-green-300" onClick={onClickIncrement}>
          <h1 className="text-white font-bold">カウントアップ</h1>
        </button>
      </main>
    </div>
  );
}

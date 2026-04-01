"use client"
import Button from "@/components/Button";
import useDwitter from "@/components/hooks/useDwitter";
import SignUpForm from "@/components/SignUpForm";
import UserArea from "@/components/UserArea";
import { useEffect } from "react";

export default function Home() {
  const {connectWallet, account, user, createUser, tweet} = useDwitter();
  return (
    <>
    
    <div className="flex min-h-screen flex-col items-center justify-center py-2 bg-zinc-50 font-sans dark:bg-black">
      
      <main className="flex w-full flex-1 flex-col items-center justify-center px-20 text-center"> 
      <h1 className="text-6xl font-bold"> 
        Welcome to <span className="text-6xl text-blue-400"> Dwitter </span>!
      </h1>

      { !account ? (
        <div className="flex flex-col items-center">
      <Button
      label = "Connect With Ethereum"
      onClickk={connectWallet}/> 

      <p className="text-sm font-bold my-2">**This site requires Metamask
         browser extension. 
        ** <br/>Happy tweeting !</p>
      </div>) : (
      (account.toUpperCase() !== user?.wallet.toUpperCase()) ?
      (
        <SignUpForm/>
      ) : 
      (<div>
        <UserArea 
        user = {user}
        tweet = {tweet}
        />
        
        </div>))}
      </main>

      <footer className="flex h-24 w-full items-center justify-center border-t ">
        Powered by Ethereum
      </footer>
      
    </div>
    </>
  );
  
}

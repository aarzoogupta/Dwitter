"use client"
import Dwitter from "./Dwitter.json";
import {ethers }from "ethers";
import { useState, useEffect } from "react";

const ContractABI = Dwitter.abi;
const ContractAddress = "0xB6e316E6E26b3E42911F9f6D68d4BFFBB5eA84a7";
//const ContractAddress = "0x078073eA22C7aBd1B407689cce11f517DEf6ce97";
const Ethereum = typeof window !== 'undefined' && (window as any).ethereum;

const getDwitterContract = async () => {
    const provider = new ethers.BrowserProvider(Ethereum)
    const signer = await provider.getSigner();
    const network = await provider.getNetwork();
    console.log("Chain ID:", network.chainId);
    return new ethers.Contract(ContractAddress, ContractABI, signer);
    
}
        
type User = {
    wallet: string
    name: string
    username: string
    bio : string
    avatar : string
}

const useDwitter = () => {
    const [currAccount, setCurrAccount] = useState<String>('');
    const [currUser, setCurrUser] = useState<User | null>(null);
    
    const connectWallet = async () => {
        try {
            if(!Ethereum) {
                console.log("Install METAMASK!");
                return;
            }
            else {
                const accounts = await Ethereum.request({ method: "eth_requestAccounts" });
                if (accounts.length === 0 ) {
                    console.log("No authorized accounts found!");
                    return;
                }
                const account = accounts[0];
                console.log("Connected to the account: ", account);
                setCurrAccount(account);
            }
        }
        catch(e) {
            console.error(e);
        }

    }

    const getUser = async () => {
        const contract = await getDwitterContract();
        console.log("contract got!", contract);
        console.log("Connected wallet:", currAccount);
        const usernamee = await contract.usernames(currAccount);
        console.log("Username from contract:", usernamee);
        const user = await contract.getUser(currAccount);
         
        const {wallet, name, username, bio, avatar} = user;
        console.log("user found: ", user);
        setCurrUser(user);
        return user;
    }

    const createUser = async (
        username: string,
        name: string,
        bio: string,
        avatar: string
    ) => {
        const contract = await getDwitterContract();
        console.log("hello dwitter")
        await contract.signup(username, name, bio, avatar);
        console.log("sign up done successfully with username", username)
        getUser();
    }

    const tweet = async (
        wallet: string,
        content: string
    ) => {
        console.log("post dwitter")
        const contract = await getDwitterContract();
        console.log("post dwitter")
        await contract.postTweet(content);
        console.log("sign up done successfully with address: ", wallet)
        
    }

    useEffect(() => {
    if(!Ethereum) {
        console.log("Install metamask!")
        return;
    }
    connectWallet();
    console.log(currAccount);
    }, [])

    useEffect(() => {
        if(currAccount)
            getUser();
    },[currAccount])
    //const Dwitter = getDwitterContract();
    return {connectWallet, account: currAccount, user: currUser, createUser, tweet};

}

export default useDwitter;
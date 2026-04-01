"use client"
import { useState } from "react"
import Button from "./Button"

type User = {
    wallet: string
    name: string
    username: string
    bio : string
    avatar : string
}

type Props = {
    user: User
    tweet: (wallet: string, content: string) => Promise<void>
}


const UserArea : React.FC<Props> = ({user, tweet}) => {
    const [content, setContent] = useState("")

    const handleChange = (e: { target: { name: string; value: string }; }) => {
        setContent(e.target.value);
        console.log(content);
    };

    return (
        <div>
            <p className="py-4">
                Hi {user.name}!
            </p>
            <form 
                onSubmit={(e) => {
                e.preventDefault();
                tweet(
                user.wallet,
                content
                );
            }}>
                <input className=""
                name="tweet"
                placeholder="What's on your mind...?"
                value={content}
                onChange={handleChange}
                required
                />
                <button disabled = {(content === "")}
                className="mx-2 rounded-xl disabled:cursor-not-allowed cursor-pointer hover:bg-blue-700 bg-blue-400 py-2 px-6 my-6 text-white"
                type="submit">
                    Post
                </button>
            </form>
        </div>
    )
}

export default  UserArea;
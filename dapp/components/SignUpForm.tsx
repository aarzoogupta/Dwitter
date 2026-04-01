"use client"
import { useState } from "react";
import useDwitter from "./hooks/useDwitter";
import Button from "./Button"

type Props = {
    label: string
    onClickk: (() => void)
}


const SignupForm = () => {
    const {connectWallet, account, user, createUser} = useDwitter();
  const [form, setForm] = useState({
    username: "",
    name: "",
    bio: "",
    avatar: "",
  });

  const handleChange = (e: { target: { name: string; value: string }; }) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    console.log(e.target.value);
    console.log((e.target.name));
    console.log(form.username);
    
      
  };

  return (
    <div className="flex flex-col items-center justify-center px-20 text-center">
      <h2 className="text-xl font-bold py-4">You need to create an account first!</h2>

      
        <form className="flex flex-col items-center justify-center px-20 text-center"
  onSubmit={(e) => {
    e.preventDefault();
    createUser(
      form.username,
      form.name,
      form.bio,
      form.avatar
    );
  }}
>
   <div className="flex flex-col items-start w-full">
        <label className="mb-1">Enter username!</label>
        <input
          className="py-2 w-full"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex flex-col items-start w-full">
        <label className="mb-1">What is your name?</label>
        <input
          className="py-2 w-full"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex flex-col items-start w-full">
        <label className="mb-1">Tell us something about yourself!</label>
        <input
          className="py-2 w-full"
          name="bio"
          placeholder="Bio"
          value={form.bio}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col items-start w-full">
        <label className="mb-1">Add a cool avatar!</label>
        <input
          className="py-2 w-full"
          name="avatar"
          placeholder="Avatar URL"
          value={form.avatar}
          onChange={handleChange}
        />
      </div>
  <button className="rounded-xl bg-blue-400 py-2 px-6 my-6 text-white" type="submit"> Sign Up </button>
</form>
    </div>
  );
}

export default SignupForm;

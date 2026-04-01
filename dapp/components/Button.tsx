"use client";

type Props = {
    label: string
    onClickk: (() => void)
}
const Button : React.FC<Props> = ({label, onClickk}) => {
    return (
        <button 
      className="rounded-xl bg-blue-400 py-2 px-6 my-6 text-white"
      onClick={onClickk}
      >
        {label}
      </button>
    )
}

export default Button;
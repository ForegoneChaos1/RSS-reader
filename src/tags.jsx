export const RandomColor = () =>
        "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");

const Tags = ({ letter }) => {
    console.log(RandomColor)
    return (
        <span className={`flex h-4 w-4 items-center justify-center rounded-[3px] bg-neutral-900 text-[10px] font-bold text-white `} style={{
            backgroundColor: RandomColor()
        }}>
            {letter}
        </span>
    )
}

export default Tags
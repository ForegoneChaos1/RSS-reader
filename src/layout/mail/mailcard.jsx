import Tags, { RandomColor } from "../../tags"

const MailCard = ({name, title, desc, tag}) => {
  return (
    <article className="group flex items-start gap-3.5 px-6 py-4 border border-[#e1e4e8]">
                <span
                    className="mt-1.5 h-2 w-2 rounded-full" style={{
                        backgroundColor: RandomColor()
                    }}
                ></span>

                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Tags letter={name.charAt(0)} /> 
                        <span className="font-medium text-gray-600">{name}</span>
                        <span>·</span>
                        <span>3h ago</span>
                    </div>

                    <h3 className="text-[15px] font-semibold text-gray-900 ">
                        {title}
                    </h3>

                    <p className="text-[13px] leading-relaxed text-gray-600 max-w-5xl">
                        {desc}
                    </p>

                    <div className="mt-1">
                        <span className="inline-block rounded bg-gray-200 px-2 py-0.5 text-[11px] font-medium text-gray-700">
                            {tag}
                        </span>
                    </div>
                </div>
            </article>
  )
}

export default MailCard
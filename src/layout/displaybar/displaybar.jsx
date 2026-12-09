import { ArrowClockwiseIcon, ListIcon, RowsIcon, SortDescendingIcon, SquaresFourIcon } from "@phosphor-icons/react"
import "./displaybar.css"

const Displaybar = () => {
    return (
        <div className="bg-white border-b border-[#e1e4e8] fixed right-0 top-15 w-[calc(100%-280px)] flex items-center justify-between px-6 py-3">
            <div className="flex items-baseline gap-2.5">
                <p className="font-bold text-2xl text-gray-900">All Items</p>
                <p className="text-sm text-[#8b949e]">47 unread</p>
            </div>

            <div className="flex items-center gap-2.5">
                <div className="flex items-center border border-[#e1e4e8] rounded-md overflow-hidden">
                    <button
                        type="button"
                        className="p-2 bg-gray-100 text-gray-800 border-r border-[#e1e4e8] hover:bg-gray-200 transition"
                        aria-label="List view"
                    >
                        <ListIcon size={18} weight="bold" />
                    </button>
                    <button
                        type="button"
                        className="p-2 bg-white text-gray-500 border-r border-[#e1e4e8] hover:bg-gray-50 transition"
                    >
                        <SquaresFourIcon size={18} />
                    </button>
                    <button
                        type="button"
                        className="p-2 bg-white text-gray-400 hover:bg-gray-50 transition"
                    >
                        <RowsIcon size={18} />
                    </button>
                </div>
                <button
                    type="button"
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-[#e1e4e8] rounded-md hover:bg-gray-50 transition"
                >
                    <SortDescendingIcon size={16} className="text-gray-500" />
                    <span>Newest</span>
                </button>

                <button
                    type="button"
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-[#e1e4e8] rounded-md hover:bg-gray-50 transition"
                >
                    <ArrowClockwiseIcon size={16} className="text-gray-500" />
                    <span>Refresh</span>
                </button>

                <button
                    type="button"
                    className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-[#e1e4e8] rounded-md hover:bg-gray-50 transition"
                >
                    Mark all read
                </button>
            </div>
        </div>
    )
}

export default Displaybar
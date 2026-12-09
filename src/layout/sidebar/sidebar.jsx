import { BookmarkSimpleIcon, CheckCircleIcon, FoldersIcon } from "@phosphor-icons/react"
import "./sidebar.css"

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="h-20 flex items-center flex-col justify-evenly w-full">
                <div className="flex bg-blue-100 text-blue-600 justify-between w-full p-1.5 rounded-md text-sm">
                    <div className="flex items-center gap-2  ">
                        <FoldersIcon />
                        <p>All Items</p>
                    </div>
                    <p>47</p>
                </div>
                <div className="flex justify-between w-full text-[#57606a] p-1.5 text-sm">
                    <div className="flex items-center gap-2 justify-between">
                        <BookmarkSimpleIcon />
                        <p>Saved</p>
                    </div>
                    <p>12</p>
                </div>
            </div>
            <hr className="bg-[#e1e4e8] border-none h-px" />
            <p className="text-[#8b949e] text-[13px] font-medium mt-4">CATEGORIES</p>
            <div>
                <div className="flex flex-col gap-3 mt-2">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between text-sm px-1.5 py-1 rounded   ">
                            <div className="flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                <span className="font-medium text-[#24292f]">Frontend</span>
                            </div>
                            <span className="text-xs text-[#8b949e]">14</span>
                        </div>

                        <div className="flex flex-col gap-1 pl-3">
                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-orange-600 text-white text-[10px] font-bold flex items-center justify-center">C</span>
                                    <span>CSS-Tricks</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">3</span>
                            </div>

                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">S</span>
                                    <span>Smashing Mag</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">4</span>
                            </div>

                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">J</span>
                                    <span>Josh Comeau</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">2</span>
                            </div>

                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">K</span>
                                    <span>Kent C. Dodds</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">2</span>
                            </div>

                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-sky-600 text-white text-[10px] font-bold flex items-center justify-center">W</span>
                                    <span>web.dev</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">3</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between text-sm px-1.5 py-1 rounded    ">
                            <div className="flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                                <span className="font-medium text-[#24292f]">Design</span>
                            </div>
                            <span className="text-xs text-[#8b949e]">11</span>
                        </div>

                        <div className="flex flex-col gap-1 pl-3">
                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-purple-500 text-white text-[10px] font-bold flex items-center justify-center">S</span>
                                    <span>Sidebar.io</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">5</span>
                            </div>

                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center">N</span>
                                    <span>NN Group</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">2</span>
                            </div>

                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-zinc-900 text-white text-[10px] font-bold flex items-center justify-center">F</span>
                                    <span>Figma Blog</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">2</span>
                            </div>

                            <div className="flex items-center justify-between text-[#57606a] text-sm px-1.5 py-1 rounded    ">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-4 h-4  rounded-sm bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">U</span>
                                    <span>UX Collective</span>
                                </div>
                                <span className="text-xs text-[#8b949e]">2</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm px-1.5 py-1 rounded    ">
                        <div className="flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            <span className="font-medium text-[#24292f]">Backend &amp; DevOps</span>
                        </div>
                        <span className="text-xs text-[#8b949e]">8</span>
                    </div>

                    <div className="flex items-center justify-between text-sm px-1.5 py-1 rounded    ">
                        <div className="flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                            <span className="font-medium text-[#24292f]">General Tech</span>
                        </div>
                        <span className="text-xs text-[#8b949e]">6</span>
                    </div>

                    <div className="flex items-center justify-between text-sm px-1.5 py-1 rounded    ">
                        <div className="flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                            <span className="font-medium text-[#24292f]">AI &amp; ML</span>
                        </div>
                        <span className="text-xs text-[#8b949e]">8</span>
                    </div>
                </div>
            </div>
            <hr className="bg-[#e1e4e8] border-none h-px my-4 " />
            <div className="flex items-center gap-2">
                <CheckCircleIcon color="#22C55E"/>
                <p className="text-[#57606a]">All feeds healthy</p>
            </div>
        </div>
    )
}

export default Sidebar
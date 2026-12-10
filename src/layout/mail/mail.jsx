const Mail = () => {
    return (
        <div className="w-[calc(100%-280px)] ml-70 mt-30.25 border border-[#e1e4e8]">
            <h2 className="text-[11px] font-semibold uppercase text-gray-500 ml-8 mt-2">
                TODAY
            </h2>
            <article class="group flex items-start gap-3.5 px-6 py-4 border border-[#e1e4e8]">
                <span
                    class="mt-1.5 h-2 w-2 rounded-full bg-blue-600"
                ></span>

                <div class="flex flex-col gap-1">
                    <div class="flex items-center gap-1.5 text-xs text-gray-500">
                        <span class="flex h-4 w-4 items-center justify-center rounded-[3px] bg-red-500 text-[10px] font-bold text-white">
                            S
                        </span>
                        <span class="font-medium text-gray-600">Smashing Magazine</span>
                        <span>·</span>
                        <span>3h ago</span>
                    </div>

                    <h3 class="text-[15px] font-semibold text-gray-900 ">
                        Practical Guide to Designing For Colorblind Users
                    </h3>

                    <p class="text-[13px] leading-relaxed text-gray-600 max-w-5xl">
                        Color blindness affects roughly 8% of men and 0.5% of women worldwide. Yet most interfaces rely heavily on color to convey meaning, status, and hierachy. Here's how to design interfaces that work for everyone without sacrificing visual richness.
                    </p>

                    <div class="mt-1">
                        <span class="inline-block rounded bg-gray-200 px-2 py-0.5 text-[11px] font-medium text-gray-700">
                            Design
                        </span>
                    </div>
                </div>
            </article>

            <article class="group flex items-start gap-3.5 px-6 py-4 border border-[#e1e4e8]">
                <span
                    class="mt-1.5 h-2 w-2  rounded-full bg-blue-600"
                ></span>

                <div class="flex flex-col gap-1">
                    <div class="flex items-center gap-1.5 text-xs text-gray-500">
                        <span class="flex h-4 w-4 items-center justify-center rounded-[3px] bg-orange-500 text-[10px] font-bold text-white">
                            C
                        </span>
                        <span class="font-medium text-gray-600">Cloudfare Blog</span>
                        <span>·</span>
                        <span>3h ago</span>
                    </div>

                    <h3 class="text-[15px] font-semibold text-gray-900 ">
                        How We Reduced P99 Latency by 60% with Edge-First Caching
                    </h3>

                    <p class="text-[13px] leading-relaxed text-gray-600 max-w-5xl">
                        Our engineering team spent the last quarter rethinking how we cache at the edge. The result: dramatically lower tail latency for our most demanding customers, and lessons applicable to any distributed system.
                    </p>

                    <div class="mt-1">
                        <span class="inline-block rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                            Backend &amp; DevOps
                        </span>
                    </div>
                </div>
            </article>

            <article class="group flex items-start gap-3.5 px-6 py-4 border border-[#e1e4e8]">
                <span
                    class="mt-1.5 h-2 w-2   rounded-full bg-blue-600"
                ></span>

                <div class="flex flex-col gap-1">
                    <div class="flex items-center gap-1.5 text-xs text-gray-500">
                        <span class="flex h-4 w-4 items-center justify-center rounded-[3px] bg-neutral-900 text-[10px] font-bold text-white">
                            S
                        </span>
                        <span class="font-medium text-gray-600">Simon Willison</span>
                        <span>·</span>
                        <span>4h ago</span>
                    </div>

                    <h3 class="text-[15px] font-semibold text-gray-900">
                        Building Effective RAG Systems: What Actually Works in Production
                    </h3>

                    <p class="text-[13px] leading-relaxed text-gray-600 max-w-5xl">
                        After months of experimenting with retrieval-augmented generation in real applications, here's what I've learned about chunking strategies, embedding models, and the surprising importance of metadata filtering.
                    </p>

                    <div class="mt-1">
                        <span class="inline-block rounded bg-purple-50 px-2 py-0.5 text-[11px] font-medium text-purple-700">
                            AI &amp; ML
                        </span>
                    </div>
                </div>
            </article>

            <article class="group flex items-start gap-3.5 px-6 py-4 border border-[#e1e4e8]">
                <span
                    class="mt-1.5 h-2 w-2   rounded-full bg-blue-600"
                ></span>

                <div class="flex flex-col gap-1">
                    <div class="flex items-center gap-1.5 text-xs text-gray-500">
                        <span class="flex h-4 w-4 items-center justify-center rounded-[3px] bg-blue-600 text-[10px] font-bold text-white">
                            J
                        </span>
                        <span class="font-medium text-gray-600">Josh Comeau</span>
                        <span>·</span>
                        <span>5h ago</span>
                    </div>

                    <h3 class="text-[15px] font-semibold text-gray-900">
                        The Surprising Truth About CSS Container Queries
                    </h3>

                    <p class="text-[13px] leading-relaxed text-gray-600 max-w-5xl">
                        Container queries have been available for a while now, but most developers are still using them like media queries with a different syntax. There's a much more powerful mental model that unlocks truly reusable components.
                    </p>

                    <div class="mt-1">
                        <span class="inline-block rounded bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-600">
                            Frontend
                        </span>
                    </div>
                </div>
            </article>
        </div>
    )
}

export default Mail
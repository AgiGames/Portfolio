import { Children } from "react"

import type { TimelineProps } from "./types"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

function Timeline({ children }: TimelineProps) {
    const childrenArray = Children.toArray(children)

    return (
        <ScrollArea>
        <div className="flex flex-row pb-5">
            {
                childrenArray.map((child, index) => (
                        <div className="flex flex-col pl-2" key={index}>
                            <div className="flex flex-row items-center">
                                <div className="rounded-full mr-2 min-w-10 bg-accent flex justify-center items-center">
                                    {index + 1}
                                </div>
                                {
                                    index < childrenArray.length - 1 && <div  className="h-px bg-accent-foreground w-full"/>
                                }
                            </div>
                            <div className="pr-20 pl-1">
                                {child}
                            </div>
                        </div>
                    )
                )
            }
        </div>
        <ScrollBar orientation="horizontal"/>
        </ScrollArea>
    );
}

export default Timeline
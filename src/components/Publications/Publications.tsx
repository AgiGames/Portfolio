import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "../ui/separator";

import { useState, useEffect } from "react"
import type { Paper } from "./types";
import { ArrowUpRight } from "lucide-react";

function Publications() {
    const [papers, setPapers] = useState<Paper[]>([])
    const AUTHOR_ID = "2382373260";

    useEffect(() => {
        const getPapers = async () => {
            const fields = [
                "title",
                "year",
                "url",
                "abstract",
                "authors"
            ].join(",");

            const res = await fetch(
                `https://api.semanticscholar.org/graph/v1/author/${AUTHOR_ID}/papers?fields=${fields}`
            );

            if (!res.ok) {
                throw new Error(`Semantic Scholar API error: ${res.status}`);
            }

            const data = await res.json();

            // Sort papers newest first
            const sortedPapers = (data.data || []).sort(
                (a: any, b: any) => (b.year || 0) - (a.year || 0)
            );

            setPapers(sortedPapers);
        }

        getPapers();
    }, []);
    
    useEffect(() => {
        console.log("Papers state updated:", papers);
    }, [papers]);

    return (
        <div className="flex justify-center items-center w-full p-5">
            <Card className="w-full">
                <CardHeader className="gap-4">
                    <CardTitle className="text-3xl">My Research</CardTitle>
                    <CardDescription>
                        Fruits of my curiosity.
                    </CardDescription>
                    <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center w-full gap-4">
                        {
                            papers.map((paper) => (
                                <Card className="w-full">
                                    <CardHeader className="gap-4">
                                        <CardTitle className="text-3xl">{paper.title}</CardTitle>
                                        <CardDescription>
                                            {
                                                paper.authors.map((author, authorIndex) => (
                                                        <>
                                                            {author.name},{authorIndex < paper.authors.length - 1 && ' '}
                                                        </>
                                                    )
                                                )
                                            }
                                        </CardDescription>
                                        <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                                    </CardHeader>
                                    <CardContent className="text-justify indent-8">
                                        {paper.abstract}
                                    </CardContent>
                                    <CardFooter className="text-sm text-muted-foreground">
                                        <a href={`${paper.url}`} target="_blank" className="flex flex-row items-center">
                                            <ArrowUpRight className="mr-2"/> Go to Publication
                                        </a>
                                    </CardFooter>
                                </Card>
                            ))
                        }
                    </div>
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground">
                    "If I have seen further it is by standing on the shoulders of Giants."<br />- Isaac Newton
                </CardFooter>
            </Card>
        </div>
    )
}

export default Publications
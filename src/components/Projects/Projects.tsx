import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "../ui/separator";
import { useState, useEffect } from "react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Code } from "lucide-react";

function Projects() {
    const [repositoryReadmes, setRepositoryReadmes] = useState<string[]>([]);

    const repositoryNames = [
        "Rangolam",
        "LOCALS",
        "AgiSort",
        "Imoltance",
        "Filamenta"
    ]

    useEffect(() => {
        const fetchReadmes = async () => {
            const readmes = await Promise.all(
                repositoryNames.map(async (name) => {
                    const response = await fetch(
                        `https://raw.githubusercontent.com/AgiGames/${name}/main/README.md`
                    );

                    return response.ok ? await response.text() : "";
                })
            );

            setRepositoryReadmes(readmes);
        }

        fetchReadmes();
    }, []);

    return (
        <div className="flex justify-center items-center w-full p-5">
            <Card className="w-full">
                <CardHeader className="gap-4">
                    <CardTitle className="text-3xl">My Creations</CardTitle>
                    <CardDescription>
                        Best of my life's work, listed for your perusal.
                    </CardDescription>
                    <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center w-full gap-4">
                        {
                            repositoryReadmes.map((readme, index) => (
                                <Card className="w-full">
                                    <CardHeader className="gap-4">
                                        <CardTitle className="text-3xl">{index + 1}{'. '}{repositoryNames[index]}</CardTitle>
                                        <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="typeset typeset-docs w-full">
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                {readme}
                                            </ReactMarkdown>
                                        </div>
                                    </CardContent>
                                    <CardFooter className="text-sm text-muted-foreground">
                                        <a href={`https://github.com/AgiGames/${repositoryNames[index]}`} target="_blank" className="flex flex-row items-center">
                                            <Code className="mr-2"/> Go to Repository
                                        </a>
                                    </CardFooter>
                                </Card>
                            ))
                        }
                    </div>
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground">
                    "A man paints with his brains and not with his hands."<br />- Michelangelo Buonarroti
                </CardFooter>
            </Card>
        </div>
    );
}

export default Projects;
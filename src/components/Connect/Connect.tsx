import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Separator } from "../ui/separator";
import linkedinIcon from '@/assets/linkedin.svg'
import githubIcon from '@/assets/github.svg'
import leetcodeIcon from '@/assets/leetcode.svg'
import { GraduationCap, Mail } from "lucide-react";

function Connect() {
    return (
        <div className="flex w-full h-full p-[10%] items-center justify-center overflow-hidden">
            <Card>
                <CardHeader>
                    <CardTitle>
                        Connect With Me
                    </CardTitle>
                    <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                </CardHeader>
                <CardContent className="flex flex-wrap justify-evenly">
                    <a href="https://github.com/AgiGames" target="_blank">
                        <img src={githubIcon} className="text-foreground w-6 h-6"/>
                    </a>
                    <a href="https://leetcode.com/u/agilesh1081/" target="_blank">
                        <img src={leetcodeIcon} className="text-foreground w-6 h-6"/>
                    </a>
                    <a href="https://www.linkedin.com/in/agilesh-arumugam-583186314/" target="_blank">
                        <img src={linkedinIcon} className="text-foreground w-6 h-6"/>
                    </a>
                    <a href="https://scholar.google.com/citations?user=01JZk8AAAAAJ" target="_blank">
                        <GraduationCap />
                    </a>
                    <a href="mailto:agilesh2k6@gmail.com">
                        <Mail />
                    </a>
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground">
                    “If you can feel that staying human is worth while, even when it can't have any result whatever, you've beaten them.”<br />- George Orwell
                </CardFooter>
            </Card>
        </div>
    )
}

export default Connect
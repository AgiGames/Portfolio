import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "../ui/separator";
import ProgrammingSkills from "../ProgrammingSkills/ProgrammingSkills";
import Timeline from "../Timeline/Timeline";
import { Book, BookBookmarkIcon, Laptop, School, University } from "lucide-react";

function AboutMe() {
    return (
        <div className="w-full h-full grid xl:grid-cols-2 xl:grid-rows-2 grid-cols-1 row-cols-3 justify-center gap-5 p-5">
            <Card>
                <CardHeader className="gap-4 h-fit">
                    <CardTitle className="text-3xl">About Me</CardTitle>
                    <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                </CardHeader>
                <CardContent className="h-full flex items-center justify-center">
                    <div className="flex flex-row items-center gap-4">
                        <img
                            src="https://github.com/AgiGames.png"
                            alt="@AgiGames"
                            className="rounded-full w-25 h-25 border"
                        />
                        <span className="text-justify">
                            Hello! I am Agilesh Arumugam, a computer science student from {" "} 
                            <a href="https://maps.app.goo.gl/ENRgxDqN9gHJsiex6" className="inline-block flex-row underline" target="_blank">
                                Tamil Nadu, India.
                            </a>
                            {" "} I am pursuing a master's degree in computer science at {" "}
                            <a href="https://www.srmist.edu.in/" className="inline-block flex-row underline" target="_blank">
                                SRM Institute of Science and Technology.
                            </a>
                        </span>
                    </div>
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground">
                    "Computer science is no more about computers than astronomy is about telescopes."<br />- Dr. Edsger W. Dijkstra
                </CardFooter>
            </Card>
            <Card>
                <CardHeader className="gap-4 h-fit">
                    <CardTitle className="text-3xl">My Programming Languages</CardTitle>
                    <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                </CardHeader>
                <CardContent className="h-full flex items-center justify-center">
                    <ProgrammingSkills />
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground">
                    Currently learning rust!
                </CardFooter>
            </Card>
            <Card className="xl:col-span-2 col-span-1">
                <CardHeader className="gap-4">
                    <CardTitle className="text-3xl">My Life</CardTitle>
                    <CardDescription>
                        Curriculum Vitae
                    </CardDescription>
                    <Separator orientation="horizontal" className="h-px bg-accent-foreground"/>
                </CardHeader>
                <CardContent>
                    <Timeline>
                        <Card className="min-w-100 max-w-100 border-0 ring-0 shadow-none">
                            <CardHeader className="gap-4">
                                <CardTitle className="text-3xl flex flex-row items-center">
                                    <School className="mr-2"/> High School
                                </CardTitle>
                                <CardDescription>
                                    Graduated with Straight As, with merit in biology.
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="text-sm text-muted-foreground">
                                Mahindra World School, May 2023
                            </CardFooter>
                        </Card>
                        <Card className="min-w-100 max-w-100 border-0 ring-0 shadow-none">
                            <CardHeader className="gap-4">
                                <CardTitle className="text-3xl flex flex-row items-center">
                                    <University className="mr-2"/> University
                                </CardTitle>
                                <CardDescription>
                                    Enrolled as an M.Tech (int.) CSE Student.
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="text-sm text-muted-foreground">
                                SRM Institute of Science and Technology, August 2023
                            </CardFooter>
                        </Card>
                        <Card className="min-w-100 max-w-100 border-0 ring-0 shadow-none">
                            <CardHeader className="gap-4">
                                <CardTitle className="text-3xl flex flex-row items-center">
                                    <Book className="mr-2"/> Publications
                                </CardTitle>
                                <CardDescription>
                                    Published some of my first research articles.
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="text-sm text-muted-foreground">
                                SRM Institute of Science and Technology, December 2024
                            </CardFooter>
                        </Card>
                        <Card className="min-w-100 max-w-100 border-0 ring-0 shadow-none">
                            <CardHeader className="gap-4">
                                <CardTitle className="text-3xl flex flex-row items-center">
                                    <Laptop className="mr-2"/> ML Internship
                                </CardTitle>
                                <CardDescription>
                                    Completed an internship @Infosys Springboard, completing all milestones.
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="text-sm text-muted-foreground">
                                Infosys, December 2025
                            </CardFooter>
                        </Card>
                        <Card className="min-w-100 max-w-100 border-0 ring-0 shadow-none">
                            <CardHeader className="gap-4">
                                <CardTitle className="text-3xl flex flex-row items-center">
                                    <Laptop className="mr-2"/> Salesforce Internship
                                </CardTitle>
                                <CardDescription>
                                    Completed a university aided internship @Salesforce, completing all milestones.
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="text-sm text-muted-foreground">
                                Salesforce, January 2026
                            </CardFooter>
                        </Card>
                        <Card className="min-w-110 max-w-110 border-0 ring-0 shadow-none">
                            <CardHeader className="gap-4">
                                <CardTitle className="text-3xl flex flex-row items-center">
                                    <BookBookmarkIcon className="mr-2"/> First Journal Publication
                                </CardTitle>
                                <CardDescription>
                                    Published my first journal publication.
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="text-sm text-muted-foreground">
                                SRM Institute of Science and Technology, November 2026
                            </CardFooter>
                        </Card>
                    </Timeline>
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground">
                    More to come!
                </CardFooter>
            </Card>
        </div>
    );
}

export default AboutMe;
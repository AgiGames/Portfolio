import {
	ClipboardIcon,
	BookOpen,
	MessageCircleMore
} from "lucide-react";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import  { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import type { NavigationProps } from "./types";
import { Button } from "../ui/button";
import { ButtonGroup } from "../ui/button-group";

function NavigationBar({ setPage }: NavigationProps) {
	const [visible, setVisible] = useState(true);
	const prevScrollY = useRef(0)

	useEffect(
		() => {
			prevScrollY.current = window.scrollY;

			function handleScroll() {
				const curScrollY = window.scrollY;

				setVisible(curScrollY < 80 || curScrollY < prevScrollY.current);
				prevScrollY.current = curScrollY;
			}
			
			window.addEventListener("scroll", handleScroll, { passive: true });
			return () => {window.removeEventListener("scroll", handleScroll)};
		},
		[]
	);

	return (
		<>
		<div className={cn(visible? "translate-y-0" : "-translate-y-full", "fixed left-0 flex justify-center w-full z-1000 transition-all rounded-full")}>
			<ButtonGroup >
				<Button 
					value="about-me"
					onClick={
						() => setPage("about-me")
					}
				>
					<Avatar size="sm">
						<AvatarImage
							src="https://github.com/AgiGames.png"
							alt="@AgiGames"
						/>
						<AvatarFallback>
							AG
						</AvatarFallback>
					</Avatar>
					About Me
				</Button>
				<Button
					value="projects"
					onClick={
						() => setPage("projects")
					}
				>
					<ClipboardIcon /> Projects
				</Button>
				<Button 
					value="publications"
					onClick={
						() => setPage("publications")
					}
				>
					<BookOpen /> Publications
				</Button>
				<Button 
					value="connect"
					onClick={
						() => setPage("connect")
					}
				>
					<MessageCircleMore /> Connect
				</Button>
			</ButtonGroup>
		</div>
		<div className="min-h-6" />
		</>
	);
}

export default NavigationBar
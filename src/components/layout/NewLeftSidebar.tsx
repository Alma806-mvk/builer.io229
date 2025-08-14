import React from "react";
import {
	SidebarProvider,
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuItem,
	SidebarMenuButton,
	SidebarSeparator,
	SidebarTrigger,
	SidebarRail
} from "@/components/ui/sidebar";
import {
	FolderOpen,
	Sparkles,
	Layers,
	Palette,
	Image,
	TrendingUp,
	BarChart3,
	Target,
	Calendar,
	Clock,
	BarChart2
} from "lucide-react";

export type ActiveTab =
	| "generator"
	| "canvas"
	| "channelAnalysis"
	| "history"
	| "search"
	| "strategy"
	| "calendar"
	| "trends"
	| "youtubeStats"
	| "thumbnailMaker"
	| "studioHub"
	| "creativity";

interface NewLeftSidebarProps {
	activeTab: ActiveTab;
	setActiveTab: (tab: ActiveTab) => void;
}

const groups: Array<{ title: string; items: Array<{ id: ActiveTab; label: string; icon: React.ReactNode }> }> = [
	{
		title: "CREATE",
		items: [
			{ id: "studioHub", label: "Studio Hub", icon: <FolderOpen className="w-4 h-4" /> },
			{ id: "generator", label: "Generator", icon: <Sparkles className="w-4 h-4" /> },
			{ id: "canvas", label: "Canvas", icon: <Layers className="w-4 h-4" /> },
			{ id: "creativity", label: "Creativity", icon: <Palette className="w-4 h-4" /> },
			{ id: "thumbnailMaker", label: "Thumbnails", icon: <Image className="w-4 h-4" /> },
		],
	},
	{
		title: "INTELLIGENCE",
		items: [
			{ id: "trends", label: "Trends", icon: <TrendingUp className="w-4 h-4" /> },
			{ id: "channelAnalysis", label: "YT Analysis", icon: <BarChart3 className="w-4 h-4" /> },
			{ id: "strategy", label: "Strategy", icon: <Target className="w-4 h-4" /> },
		],
	},
	{
		title: "PLANNING",
		items: [
			{ id: "calendar", label: "Calendar", icon: <Calendar className="w-4 h-4" /> },
			{ id: "history", label: "History", icon: <Clock className="w-4 h-4" /> },
			{ id: "youtubeStats", label: "YT Stats", icon: <BarChart2 className="w-4 h-4" /> },
		],
	},
];

export default function NewLeftSidebar({ activeTab, setActiveTab }: NewLeftSidebarProps) {
	return (
		<SidebarProvider>
			<Sidebar collapsible="icon" className="bg-sidebar">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Navigation</SidebarGroupLabel>
						<SidebarMenu>
							{groups.map((group) => (
								<React.Fragment key={group.title}>
									<SidebarSeparator />
									<SidebarGroupLabel>{group.title}</SidebarGroupLabel>
									{group.items.map((item) => (
										<SidebarMenuItem key={item.id}>
											<SidebarMenuButton
												isActive={activeTab === item.id}
												onClick={() => setActiveTab(item.id)}
											>
												{item.icon}
												<span>{item.label}</span>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</React.Fragment>
							))}
						</SidebarMenu>
					</SidebarGroup>
				</SidebarContent>
				<SidebarRail />
			</Sidebar>
		</SidebarProvider>
	);
}
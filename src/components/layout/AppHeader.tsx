import React from "react";
import { TopNavigation as NewTopNavigation } from "@/../new_main_app_navbar/command-center-glow-main/command-center-glow-main/src/components/navigation/TopNavigation";

interface AppHeaderProps {
	user: any;
	showUserMenu: boolean;
	setShowUserMenu: (show: boolean) => void;
	billingInfo: any;
	onSignInClick: () => void;
	onNavigateToBilling: () => void;
	onNavigateToAccount: () => void;
	onSignOut: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
	user,
	showUserMenu,
	setShowUserMenu,
	billingInfo,
	onSignInClick,
	onNavigateToBilling,
	onNavigateToAccount,
	onSignOut,
}) => {
	return (
		<div className="desktop-only">
			<NewTopNavigation />
		</div>
	);
};

export default AppHeader;

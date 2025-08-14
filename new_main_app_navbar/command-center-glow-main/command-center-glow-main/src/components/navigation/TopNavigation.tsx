import { useState } from 'react';
import { 
  Search, 
  Command, 
  HelpCircle, 
  Bell, 
  User, 
  Settings, 
  CreditCard, 
  LogOut,
  Sparkles,
  Palette,
  Layers,
  Brain,
  TrendingUp,
  BarChart3,
  Lightbulb,
  Calendar,
  History,
  Youtube
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { NavigationDropdown } from './NavigationDropdown';

interface NavItem {
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  href: string;
}

const CREATE_ITEMS: NavItem[] = [
  { 
    name: 'Studio Hub', 
    description: 'Central command center for all your creative projects and workflows',
    icon: Sparkles, 
    href: '/studio' 
  },
  { 
    name: 'Generator', 
    description: 'AI-powered content generation tools for scripts, ideas, and concepts',
    icon: Brain, 
    href: '/generator' 
  },
  { 
    name: 'Canvas', 
    description: 'Visual design workspace for thumbnails, graphics, and creative assets',
    icon: Layers, 
    href: '/canvas' 
  },
  { 
    name: 'Creativity', 
    description: 'Advanced creative tools and templates for professional content',
    icon: Palette, 
    href: '/creativity' 
  },
  { 
    name: 'Thumbnails', 
    description: 'Specialized thumbnail creator with A/B testing and optimization',
    icon: Lightbulb, 
    href: '/thumbnails' 
  },
];

const INTELLIGENCE_ITEMS: NavItem[] = [
  { 
    name: 'Trends', 
    description: 'Real-time trend analysis and content opportunity insights',
    icon: TrendingUp, 
    href: '/trends' 
  },
  { 
    name: 'YT Analysis', 
    description: 'Deep dive analytics for YouTube performance and competitor research',
    icon: Youtube, 
    href: '/yt-analysis' 
  },
  { 
    name: 'Strategy', 
    description: 'Data-driven content strategy and performance optimization tools',
    icon: BarChart3, 
    href: '/strategy' 
  },
];

const PLANNING_ITEMS: NavItem[] = [
  { 
    name: 'Calendar', 
    description: 'Content scheduling and publication timeline management',
    icon: Calendar, 
    href: '/calendar' 
  },
  { 
    name: 'History', 
    description: 'Complete archive of your projects, revisions, and past work',
    icon: History, 
    href: '/history' 
  },
  { 
    name: 'YT Stats', 
    description: 'Comprehensive YouTube analytics and performance tracking dashboard',
    icon: BarChart3, 
    href: '/yt-stats' 
  },
];

export function TopNavigation() {
  const [searchValue, setSearchValue] = useState('');
  const [isFreePlan] = useState(true); // This would come from user context
  const [credits] = useState(150); // This would come from user context

  return (
    <nav className="glass-nav sticky top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left Side - Logo & Navigation Menus */}
          <div className="flex items-center space-x-6">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <img 
                src="/lovable-uploads/dfeb575c-dc85-4436-aa9a-894e14c285c3.png" 
                alt="CreateGen Studio Logo" 
                className="w-7 h-7"
              />
              <h1 className="gradient-text text-lg font-bold">CreateGen Studio</h1>
            </div>

            {/* Main Navigation Dropdowns */}
            <div className="hidden md:flex items-center space-x-4">
              <NavigationDropdown
                title="CREATE"
                items={CREATE_ITEMS}
              />
              <NavigationDropdown
                title="INTELLIGENCE"
                items={INTELLIGENCE_ITEMS}
              />
              <NavigationDropdown
                title="PLANNING"
                items={PLANNING_ITEMS}
              />
            </div>
          </div>

          {/* Center - Command Palette Search */}
          <div className="flex-1 max-w-sm mx-8 lg:mx-12">
            <div className="command-palette">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search your studio..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-muted-foreground"
              />
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Command className="h-3 w-3" />
                <span>K</span>
              </div>
            </div>
          </div>

          {/* Right Side - Utilities */}
          <div className="flex items-center space-x-3">
            {/* Help Button */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="utility-button">
                  <HelpCircle className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-dropdown w-64" align="end" sideOffset={8}>
                <DropdownMenuLabel className="font-semibold text-foreground">
                  Help & Support
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">Help Center</div>
                    <div className="text-xs text-muted-foreground">Browse guides and tutorials</div>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <Command className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">Keyboard Shortcuts</div>
                    <div className="text-xs text-muted-foreground">View all shortcuts</div>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">Contact Support</div>
                    <div className="text-xs text-muted-foreground">Get help from our team</div>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="utility-button relative">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </Button>

            {/* Credits Display */}
            <div className="credit-display">
              <Sparkles className="h-4 w-4 text-brand-purple" />
              <span className="text-sm font-medium">{credits}</span>
              <span className="text-xs text-muted-foreground">credits</span>
            </div>

            {/* Upgrade Button (for free users) */}
            {isFreePlan && (
              <Button className="upgrade-button">
                Upgrade to Pro
              </Button>
            )}

            {/* User Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="utility-button">
                  <User className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-dropdown w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">John Doe</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      john@example.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Account Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CreditCard className="mr-2 h-4 w-4" />
                  <span>Billing</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
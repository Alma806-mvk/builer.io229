import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavItem {
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  href: string;
}

interface NavigationDropdownProps {
  title: string;
  items: NavItem[];
}

export function NavigationDropdown({ title, items }: NavigationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger className="nav-item group flex items-center gap-2 focus:outline-none">
        <span className="text-sm font-medium">{title}</span>
        <ChevronDown 
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            isOpen && "rotate-180"
          )} 
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="glass-dropdown w-80 mt-2 p-2" 
        align="start"
        sideOffset={8}
      >
        {items.map((item) => {
          const IconComponent = item.icon;
          return (
            <DropdownMenuItem 
              key={item.name}
              className="group flex items-start gap-4 px-4 py-4 cursor-pointer transition-all duration-300 hover:bg-nav-hover focus:bg-nav-hover rounded-lg mb-1 last:mb-0"
              onClick={() => {
                // Handle navigation here
                console.log(`Navigate to ${item.href}`);
              }}
            >
              <div className="flex-shrink-0 p-2 rounded-lg bg-accent/50 group-hover:bg-brand-purple/20 transition-colors duration-300">
                <IconComponent className="h-4 w-4 text-muted-foreground group-hover:text-brand-purple transition-colors duration-300" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground group-hover:text-brand-purple transition-colors duration-300">
                  {item.name}
                </div>
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {item.description}
                </div>
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
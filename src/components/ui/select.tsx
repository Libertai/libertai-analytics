import * as React from "react";
import { cn } from "@/lib/utils";

// Stays local (not @libertai/ui/select): this is a styled native <select>, the shared one is a
// radix combobox with an incompatible API.

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
	({ className, ...props }, ref) => (
		<select
			ref={ref}
			className={cn(
				"h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring [color-scheme:light] dark:[color-scheme:dark] [&_option]:bg-background [&_option]:text-foreground",
				className,
			)}
			{...props}
		/>
	),
);
Select.displayName = "Select";

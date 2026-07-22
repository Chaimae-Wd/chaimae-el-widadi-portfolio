import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Fusionne les classes CSS et résout les conflits Tailwind.
 *
 * Exemple :
 * cn("px-4", condition && "bg-blue-500", "px-6")
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
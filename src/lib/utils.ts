import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge must know the custom type scale (tailwind.config.ts → fontSize),
// otherwise it reads `text-mini` as a colour and drops it next to `text-ink-3`.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "2xs",
            "display-1",
            "display-2",
            "display-3",
            "title-1",
            "title-2",
            "title-3",
            "lead",
            "large",
            "regular",
            "small",
            "mini",
            "micro",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

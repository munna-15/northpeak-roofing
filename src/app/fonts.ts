import { Wix_Madefor_Display, Wix_Madefor_Text } from "next/font/google";
/* Add a loader here to offer another font, then select its key in site.config.ts. */
const display = Wix_Madefor_Display({ subsets: ["latin"] });
const text = Wix_Madefor_Text({ subsets: ["latin"] });
export const fonts = { madeforDisplay: display.style.fontFamily, madeforText: text.style.fontFamily };

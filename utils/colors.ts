import { hsl2oklch } from "colorizr"

export function convertHslToOklch(input: string): string {
  try {
    // Regular expression to match HSL values with support for numbered variables (like --chart-1)
    const hslRegex = /--([a-zA-Z0-9-]+):\s*([0-9.]+)\s+([0-9.]+)%\s+([0-9.]+)%;/g

    // Process all matches in the input string
    return input.replace(hslRegex, (match, varName, h, s, l) => {
      try {
        const oklchColor = hsl2oklch({
          h: Number.parseFloat(h),
          s: Number.parseFloat(s),
          l: Number.parseFloat(l),
        })

        // Format to 3 decimal places
        const lValue = oklchColor.l.toFixed(3)
        const cValue = oklchColor.c.toFixed(3)
        const hValue = oklchColor.h.toFixed(3)

        return `--${varName}: oklch(${lValue} ${cValue} ${hValue});`
      } catch (e) {
        console.error(`Error converting ${match}:`, e)
        return match
      }
    })
  } catch (error) {
    console.error("Conversion error:", error)
    return "Error converting tokens. Please check your input format."
  }
}

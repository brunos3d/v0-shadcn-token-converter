"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRightIcon } from "lucide-react"
import { TEMPLATE_HSL_TOKENS } from "@/constants/hsl-tokens"
import { convertHslToOklch } from "@/utils/colors"

export default function TokenConverter() {
  const [inputCode, setInputCode] = useState(TEMPLATE_HSL_TOKENS)
  const [outputCode, setOutputCode] = useState("")

  const handleConvert = () => {
    const result = convertHslToOklch(inputCode)
    setOutputCode(result)
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">shadcn/ui Token Converter</h1>
      <p className="text-center mb-8 text-muted-foreground">
        Convert shadcn/ui tokens from HSL format to OKLCH format for Tailwind v4 compatibility
      </p>

      <div className="flex flex-col">
        <div className="flex items-center justify-center h-10 mb-4">
          <Button onClick={handleConvert} className="flex items-center gap-2">
            Convert <ArrowRightIcon size={16} />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-4">
            <h2 className="text-xl font-semibold mb-2">Input (HSL Format)</h2>
            <p className="text-sm text-muted-foreground mb-4">Paste your shadcn/ui tokens in HSL format</p>
            <textarea
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              className="w-full h-[400px] p-4 font-mono text-sm border rounded-md bg-muted/30"
              spellCheck="false"
            />
          </Card>

          <Card className="p-4 flex-1">
            <h2 className="text-xl font-semibold">Output (OKLCH Format)</h2>
            <p className="text-sm text-muted-foreground mb-4">Your converted OKLCH tokens are ready to use</p>
            <textarea
              value={outputCode}
              readOnly
              className="w-full h-[400px] p-4 font-mono text-sm border rounded-md bg-muted/30"
              spellCheck="false"
            />
          </Card>
        </div>
      </div>

      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>This converter uses the colorizr package to transform HSL color values to OKLCH format.</p>
        <p className="mt-2">
          OKLCH is a perceptually uniform color space that provides better color consistency across different displays.
        </p>
      </div>
    </div>
  )
}

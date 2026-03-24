"use client"

import { useState, useRef } from "react"
import { ScriptForm } from "@/components/script-form"
import { ScriptOutput } from "@/components/script-output"
import { LanguageSelector } from "@/components/language-selector"
import { Zap, TrendingUp, Clock } from "lucide-react"

export default function Home() {
  const [script, setScript] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [language, setLanguage] = useState("hinglish")
  const lastRequestRef = useRef<{ topic: string; tone: string; inspirationLinks: string; extraInstructions: string; language: string } | null>(null)

  const handleGenerate = async (data: { topic: string; tone: string; inspirationLinks: string; extraInstructions: string }) => {
    setIsLoading(true)
    setScript("")
    const requestData = { ...data, language }
    lastRequestRef.current = requestData

    try {
      const response = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      })

      if (!response.ok) {
        throw new Error("Failed to generate script")
      }
      if (!response.body) throw new Error("No response body")

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        setScript((prev) => prev + chunk)
      }
    } catch (error) {
      console.error("Error generating script:", error)
      setScript("Error generating script. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegenerate = () => {
    if (lastRequestRef.current) {
      handleGenerate(lastRequestRef.current)
    }
  }

  return (
    <main className="min-h-screen bg-background relative">
      {/* Background gradient orbs for glass effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/10 blur-[150px]" />
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full bg-blue-500/10 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="glass-header sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Zap className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-semibold text-foreground text-lg">ScriptGen</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">Script Generator</span>
            <LanguageSelector 
              selectedLanguage={language} 
              onLanguageChange={setLanguage} 
            />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent text-sm font-medium tracking-wide uppercase mb-4">
            AI-Powered Script Writer
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Generate Viral Script
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Create high-retention Hinglish scripts optimized for maximum views, 
            engagement, and subscriber growth. Powered by AI.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 pb-8">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card rounded-xl p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-medium text-foreground text-sm">High Retention</h3>
              <p className="text-muted-foreground text-xs">Pattern interrupts every 5-7 seconds</p>
            </div>
          </div>
          <div className="glass-card rounded-xl p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-medium text-foreground text-sm">Viral Hooks</h3>
              <p className="text-muted-foreground text-xs">Attention-grabbing first 3 seconds</p>
            </div>
          </div>
          <div className="glass-card rounded-xl p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-medium text-foreground text-sm">45-55 Seconds</h3>
              <p className="text-muted-foreground text-xs">Optimal length for Shorts algorithm</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Create Your Script
            </h2>
            <ScriptForm onGenerate={handleGenerate} isLoading={isLoading} />
          </div>

          {/* Output */}
          <div>
            <ScriptOutput 
              script={script} 
              isStreaming={isLoading} 
              onRegenerate={script && !isLoading ? handleRegenerate : undefined}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-4">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          Generate viral Hinglish scripts for YouTube Shorts with AI
        </div>
      </footer>
    </main>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Instrument_Serif } from "next/font/google"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
})

export type AvatarList = {
  image: string
}

type HeroSectionProps = {
  avatarList: AvatarList[]
}

const HERO_TAGS = ["Leather Goods", "Luxury Accessories"]

const ROTATING_WORDS = ["STYLE", "LIVING"] as const

function HeroSection({ avatarList: _avatarList }: HeroSectionProps) {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length)
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  const currentWord = ROTATING_WORDS[wordIndex]

  return (
    <section className="relative overflow-x-clip">
      {/* Ambient Left Blue & Right Yellow/Amber Glows extending up behind Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 inset-x-0 bottom-0 -z-10"
      >
        <div className="absolute -top-12 -left-32 h-160 w-[62%] rounded-full bg-sky-200/80 blur-[130px] dark:bg-slate-800/70" />
        <div className="absolute -top-12 -right-32 h-165 w-[62%] rounded-full bg-amber-200/75 blur-[130px] dark:bg-stone-700/70" />
        <div className="absolute inset-0 bg-linear-to-r from-sky-100/55 via-transparent to-amber-100/55 blur-3xl dark:from-slate-800/30 dark:via-transparent dark:to-stone-700/30" />
      </div>

      <div className="relative w-full pt-2 pb-0 md:pt-4 lg:pt-4">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Editorial Content */}
            <div className="flex flex-col items-center justify-between gap-5 pb-4 text-center sm:gap-6 lg:col-span-6 lg:items-start lg:pb-10 lg:text-left">
              {/* Top Category Pills */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex w-full flex-wrap items-center justify-center gap-3 border-b border-border/50 pb-4 lg:justify-start"
              >
                {HERO_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/75 px-4 py-1.5 text-sm font-medium text-foreground/80 backdrop-blur-sm"
                  >
                    <span className="size-2 rounded-full bg-foreground" />
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.05, ease: "easeOut" }}
                className="leading-[1.02] font-semibold tracking-tight"
              >
                <span className="flex flex-nowrap items-baseline justify-center gap-x-2.5 text-[2.1rem] whitespace-nowrap uppercase sm:gap-x-3.5 sm:text-5xl lg:justify-start lg:text-[3.75rem] xl:text-[4.5rem]">
                  <span>MODERN</span>
                  <span className="relative inline-flex overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={currentWord}
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -28 }}
                        transition={{ duration: 0.45, ease: "easeInOut" }}
                        className="inline-block font-semibold tracking-tight text-foreground"
                      >
                        {currentWord}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
                <span
                  className={`${instrumentSerif.className} mt-2 block text-4xl font-normal tracking-tight sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]`}
                >
                  , For Every Day
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.12, ease: "easeOut" }}
                className="max-w-md text-xs leading-relaxed font-normal text-muted-foreground sm:max-w-lg sm:text-sm"
              >
                Discover Nova Store&apos;s exclusive collection of high-quality
                apparel, luxury accessories, and smart tech. Elevate your
                everyday look with the best lifestyle products online.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start"
              >
                <Link href="/shop">
                  <Button className="group relative h-12 w-fit cursor-pointer overflow-hidden rounded-full p-1 ps-6 pe-14 text-sm font-medium transition-all duration-500 hover:ps-14 hover:pe-6">
                    <span className="relative z-10 transition-all duration-500">
                      Shop Now
                    </span>
                    <span className="absolute right-1 flex h-9 w-9 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:right-[calc(100%-40px)] group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  </Button>
                </Link>

                <Link href="/about">
                  <Button
                    variant="outline"
                    className="h-12 cursor-pointer rounded-full border border-foreground bg-background/70 px-6 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-muted"
                  >
                    Explore Our Story
                  </Button>
                </Link>
              </motion.div>

              {/* Editorial Stats & Social Proof Strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.28, ease: "easeOut" }}
                className="mx-auto grid w-full max-w-md grid-cols-2 gap-6 border-t border-border/50 pt-6 sm:gap-8 lg:mx-0 lg:pt-7"
              >
                <div className="flex flex-col items-center gap-1.5 border-r border-border/50 pr-4 lg:items-start">
                  <span className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    10K+
                  </span>
                  <span className="text-xs leading-snug font-medium text-foreground/75 sm:text-sm">
                    Happy customers worldwide
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5 lg:items-start">
                  <div className="flex items-center justify-center gap-2 lg:justify-start">
                    <span className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                      4.9
                    </span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <img
                          key={index}
                          src="https://images.shadcnspace.com/assets/svgs/icon-star.svg"
                          alt="star"
                          className="size-4 sm:size-5"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs leading-snug font-medium text-foreground/75 sm:text-sm">
                    Verified customer rating
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Right Cutout Models PNG — Larger & Shifted Right, Bottom-Anchored */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.15, ease: "easeOut" }}
              className="flex items-end justify-center self-end lg:col-span-5 lg:-mr-10 lg:translate-x-6 lg:justify-end xl:-mr-16 xl:translate-x-10"
            >
              <img
                src="/assets/hero-models.png"
                alt="NOVA models wearing the structured brown leather backpack and carrying the tan leather tote bag"
                className="max-h-115 w-auto object-contain object-bottom select-none sm:max-h-140 lg:max-h-177.5 xl:max-h-190"
              />
            </motion.div>
          </div>
        </div>

        {/* Seamless End-to-End White Bottom Edge Fade (No Line / No Blur) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-linear-to-t from-background from-15% via-background/70 via-50% to-transparent sm:h-24"
        />
      </div>
    </section>
  )
}

export default HeroSection

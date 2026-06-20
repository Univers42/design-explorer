"use client"

import * as React from "react"
import { Plus } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-t border-line last:border-b", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex flex-1 items-center justify-between gap-6 py-6 text-left outline-none cursor-pointer transition-colors",
          "text-lg font-medium text-ink hover:text-accent",
          "focus-visible:text-accent",
          "[&[data-state=open]>span>svg]:rotate-45 [&[data-state=open]]:text-accent",
          className
        )}
        {...props}
      >
        {children}
        <span className="flex size-9 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-accent group-data-[state=open]:border-accent group-data-[state=open]:bg-accent">
          <Plus className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-data-[state=open]:text-accent-ink" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div
        className={cn(
          "pb-7 pr-12 text-[0.95rem] leading-relaxed text-ink-mute",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

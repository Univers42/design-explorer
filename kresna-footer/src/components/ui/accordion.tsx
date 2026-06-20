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
      className={cn(
        "nb-border bg-paper-2 nb-shadow-sm transition-transform data-[state=open]:bg-pop-yellow",
        className
      )}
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
          "group flex flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-700 outline-none transition-all md:text-lg [&[data-state=open]>div>svg]:rotate-45",
          className
        )}
        {...props}
      >
        {children}
        <div className="grid size-8 shrink-0 place-items-center border-[2.5px] border-ink bg-white shadow-[3px_3px_0_0_#0e1014] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
          <Plus className="size-4 transition-transform duration-200" strokeWidth={3} />
        </div>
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
      className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("border-t-[3px] border-ink/90 px-5 pt-4 pb-5 text-base font-500 leading-relaxed", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }

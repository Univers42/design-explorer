import { useEffect, useState } from "react"
import { motion } from "motion/react"

const MESSAGES = ["Are you here?", "Yes, I am.", "Speak soon."]
const TYPE_MS = 100
const DELETE_MS = 50
const PAUSE_MS = 2000

/**
 * Bitmap-font typing overlay positioned onto the phone screen inside the hero
 * video (spec technique). Types each message, pauses, deletes, advances.
 */
export function TypingMessages() {
  const [msgIndex, setMsgIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = MESSAGES[msgIndex]

    if (!deleting && text === full) {
      const t = setTimeout(() => setDeleting(true), PAUSE_MS)
      return () => clearTimeout(t)
    }

    if (deleting && text === "") {
      setDeleting(false)
      setMsgIndex((i) => (i + 1) % MESSAGES.length)
      return
    }

    const t = setTimeout(
      () => {
        setText((cur) =>
          deleting ? cur.slice(0, -1) : full.slice(0, cur.length + 1)
        )
      },
      deleting ? DELETE_MS : TYPE_MS
    )
    return () => clearTimeout(t)
  }, [text, deleting, msgIndex])

  return (
    <div className="pointer-events-none absolute bottom-[32%] left-[48.5%] z-30 flex w-[110px] -translate-x-1/2 justify-start text-left sm:w-[130px] md:left-[47.5%] lg:left-[48.5%]">
      <span className="font-nokia min-h-[1.5em] text-[10px] leading-tight break-words text-[#2A3616] sm:text-[14px]">
        {text}
        <motion.span
          className="ml-1 inline-block h-3 w-1.5 align-middle bg-[#2A3616]"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      </span>
    </div>
  )
}

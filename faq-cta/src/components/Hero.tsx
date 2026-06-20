import { useMemo, useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, ArrowDownUp, ShieldCheck, Star } from "lucide-react"

type Currency = { code: string; flag: string; rate: number } // rate vs 1 USD

const currencies: Currency[] = [
  { code: "USD", flag: "🇺🇸", rate: 1 },
  { code: "EUR", flag: "🇪🇺", rate: 0.92 },
  { code: "GBP", flag: "🇬🇧", rate: 0.79 },
  { code: "INR", flag: "🇮🇳", rate: 83.2 },
  { code: "NGN", flag: "🇳🇬", rate: 1480 },
  { code: "MXN", flag: "🇲🇽", rate: 17.1 },
  { code: "PHP", flag: "🇵🇭", rate: 56.4 },
]

const FEE_RATE = 0.003 // 0.3%

function fmt(n: number) {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 })
}

export function Hero() {
  const [amount, setAmount] = useState("1000")
  const [from, setFrom] = useState("USD")
  const [to, setTo] = useState("EUR")

  const { fee, sendUsd, recipientGets, rate } = useMemo(() => {
    const a = Math.max(0, parseFloat(amount) || 0)
    const fromC = currencies.find((c) => c.code === from)!
    const toC = currencies.find((c) => c.code === to)!
    const inUsd = a / fromC.rate
    const feeUsd = inUsd * FEE_RATE
    const afterFee = inUsd - feeUsd
    return {
      fee: feeUsd * fromC.rate,
      sendUsd: a,
      recipientGets: afterFee * toC.rate,
      rate: toC.rate / fromC.rate,
    }
  }, [amount, from, to])

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-28 md:pt-36">
      {/* soft ambient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,142,83,0.10),transparent_70%)]"
      />
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 shadow-sm"
          >
            <span className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-3 fill-current" />
              ))}
            </span>
            Rated 4.9 by 200,000+ senders
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 text-balance text-5xl font-extrabold leading-[0.98] tracking-tighter-custom md:text-7xl"
          >
            Money that moves
            <br />
            without borders.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-neutral-600"
          >
            Send to 150+ countries at the real mid-market rate with one
            transparent fee. No hidden margins, no waiting around.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() =>
                document
                  .querySelector("#cta")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(0,0,0,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40"
            >
              Get started today
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() =>
                document
                  .querySelector("#how")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-semibold text-neutral-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40"
            >
              See how it works
            </button>
          </motion.div>

          <p className="mt-5 inline-flex items-center gap-2 text-xs text-neutral-500">
            <ShieldCheck className="size-4 text-neutral-700" />
            Bank-grade security · Funds safeguarded with regulated partners
          </p>
        </div>

        {/* interactive transfer calculator */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-[24px] border border-border bg-white p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)] md:p-8"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-neutral-900">
              Send money
            </h2>
            <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600">
              Fee 0.3%
            </span>
          </div>

          <div className="relative mt-5 space-y-2">
            <AmountRow
              label="You send"
              value={amount}
              onChange={setAmount}
              currency={from}
              onCurrency={setFrom}
              currencies={currencies}
              editable
            />

            <div className="relative flex justify-center">
              <button
                onClick={swap}
                aria-label="Swap currencies"
                className="absolute -top-5 z-10 grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-white text-neutral-700 shadow-sm transition-all hover:-translate-y-0.5 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40"
              >
                <ArrowDownUp className="size-4" />
              </button>
            </div>

            <AmountRow
              label="They receive"
              value={fmt(recipientGets)}
              currency={to}
              onCurrency={setTo}
              currencies={currencies}
            />
          </div>

          <dl className="mt-5 space-y-2 rounded-xl bg-neutral-50 p-4 text-sm">
            <Row k={`Our fee`} v={`${fmt(fee)} ${from}`} />
            <Row
              k="Exchange rate"
              v={`1 ${from} = ${rate.toLocaleString("en-US", {
                maximumFractionDigits: 4,
              })} ${to}`}
            />
            <Row k="Arrives" v="In seconds" accent />
          </dl>

          <button
            onClick={() =>
              document
                .querySelector("#cta")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-5 w-full cursor-pointer rounded-xl bg-neutral-900 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40"
          >
            Send {sendUsd ? fmt(sendUsd) : "money"} {from}
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function AmountRow({
  label,
  value,
  onChange,
  currency,
  onCurrency,
  currencies,
  editable = false,
}: {
  label: string
  value: string
  onChange?: (v: string) => void
  currency: string
  onCurrency: (v: string) => void
  currencies: Currency[]
  editable?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3.5 focus-within:border-neutral-400">
      <div className="min-w-0 flex-1">
        <span className="block text-xs text-neutral-500">{label}</span>
        {editable ? (
          <input
            inputMode="decimal"
            value={value}
            onChange={(e) =>
              onChange?.(e.target.value.replace(/[^0-9.]/g, ""))
            }
            className="w-full bg-transparent text-2xl font-semibold tracking-tight text-neutral-900 outline-none"
          />
        ) : (
          <span className="block truncate text-2xl font-semibold tracking-tight text-neutral-900">
            {value}
          </span>
        )}
      </div>
      <div className="relative shrink-0">
        <select
          aria-label={`${label} currency`}
          value={currency}
          onChange={(e) => onCurrency(e.target.value)}
          className="cursor-pointer appearance-none rounded-lg border border-border bg-neutral-50 py-2 pl-3 pr-8 text-sm font-semibold text-neutral-900 outline-none transition-colors hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-neutral-900/40"
        >
          {currencies.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-neutral-500">{k}</dt>
      <dd
        className={
          accent ? "font-semibold text-green-600" : "font-medium text-neutral-900"
        }
      >
        {v}
      </dd>
    </div>
  )
}

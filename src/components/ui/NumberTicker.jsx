import { useEffect, useState } from "react"

export function NumberTicker({ value, duration = 1500 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = parseInt(value, 10)
    if (start === end) return

    let totalMilSecDur = parseInt(duration)
    let incrementTime = (totalMilSecDur / end) * 2

    let timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start === end) clearInterval(timer)
    }, incrementTime)

    return () => clearInterval(timer)
  }, [value, duration])

  return <span>{count}</span>
}

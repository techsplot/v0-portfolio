"use client"

import { useEffect, useRef, useState } from "react"

export function CopyEmail({ email }: { email: string }) {
  const [note, setNote] = useState("")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    let result = "Email address copied"
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      result = "The copy did not work. Select the address and copy it."
    }
    setNote(result)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setNote(""), 6000)
  }

  return (
    <>
      <button type="button" className="button button-mint" onClick={copy}>
        Copy email
      </button>
      <span role="status">{note}</span>
    </>
  )
}

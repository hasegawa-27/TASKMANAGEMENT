import { useEffect, useState } from 'react'

interface SearchBarProps {
  onSearch: (keyword: string) => void
  debounceMs?: number
}

export function SearchBar({ onSearch, debounceMs = 300 }: SearchBarProps) {
  const [value, setValue] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => onSearch(value.trim()), debounceMs)
    return () => clearTimeout(timer)
  }, [value, debounceMs, onSearch])

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="カードを検索（タイトル・説明文）"
      className="w-80 rounded-md border-none px-3 py-2 text-sm text-[#172b4d] shadow-[0_1px_0_rgba(9,30,66,0.25)] outline-none focus:ring-2 focus:ring-[#0079bf]"
    />
  )
}

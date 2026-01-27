'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const INDICES = [
  { value: 'NIFTY50', label: 'NIFTY 50' },
  { value: 'SENSEX', label: 'BSE SENSEX' },
  { value: 'NIFTY BANK', label: 'NIFTY Bank' },
  { value: 'IT', label: 'NIFTY IT' },
  { value: 'MIDCAP', label: 'NIFTY Midcap 100' },
  { value: 'SMALLCAP', label: 'NIFTY Smallcap 100' },
  { value: 'METAL', label: 'NIFTY Metal' },
]

interface IndexSelectorProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
}

export function IndexSelector({ value, onChange, disabled }: IndexSelectorProps) {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger className="w-[220px]">
        <SelectValue placeholder="Select an index" />
      </SelectTrigger>
      <SelectContent>
        {INDICES.map((index) => (
          <SelectItem key={index.value} value={index.value}>
            {index.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

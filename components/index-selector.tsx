'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { INDICES, type IndexType } from '@/lib/types'

interface IndexSelectorProps {
  value: IndexType
  onChange: (value: IndexType) => void
  disabled?: boolean
}

export function IndexSelector({ value, onChange, disabled }: IndexSelectorProps) {
  const selectedIndex = INDICES.find((i) => i.value === value)
  
  return (
    <Select value={value} onValueChange={(v) => onChange(v as IndexType)} disabled={disabled}>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Select an index">
          {selectedIndex?.label ?? value}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {INDICES.map((index) => (
          <SelectItem key={index.value} value={index.value}>
            <div className="flex flex-col items-start">
              <span>{index.label}</span>
              <span className="text-xs text-muted-foreground">{index.description}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

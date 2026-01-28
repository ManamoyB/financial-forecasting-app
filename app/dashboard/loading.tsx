import { Spinner } from '@/components/ui/spinner'

export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Spinner className="h-10 w-10 text-accent" />
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    </div>
  )
}

'use client'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export function Logo({ className = '', size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: 24, text: 'text-lg' },
    md: { icon: 32, text: 'text-xl' },
    lg: { icon: 48, text: 'text-3xl' },
  }

  const { icon, text } = sizes[size]

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <circle
          cx="24"
          cy="24"
          r="22"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-primary"
        />
        <path
          d="M12 30L18 24L24 28L30 18L36 22"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent"
        />
        <circle
          cx="36"
          cy="22"
          r="3"
          fill="currentColor"
          className="text-accent"
        />
      </svg>
      {showText && (
        <span className={`font-semibold tracking-tight ${text}`}>
          Market<span className="text-accent">Sight</span>
        </span>
      )}
    </div>
  )
}

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  )
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12.04 3.5a8.44 8.44 0 0 0-7.3 12.68L3.5 20.5l4.43-1.2a8.43 8.43 0 1 0 4.11-15.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.2c-.22-.48-.45-.49-.66-.5h-.55c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.39 0 1.4 1.02 2.76 1.17 2.95.14.2 1.98 3.15 4.9 4.28 2.42.95 2.91.76 3.43.71.53-.05 1.7-.69 1.94-1.36.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.33-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.15-.64.14-.19.29-.73.94-.9 1.13-.16.19-.33.21-.61.07-.29-.14-1.23-.45-2.34-1.44-.86-.77-1.45-1.72-1.62-2.01-.16-.29-.02-.45.13-.59.13-.13.29-.34.43-.5.15-.17.2-.29.29-.48.1-.2.05-.36-.02-.5-.07-.14-.64-1.56-.88-2.13Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function WhistleLogo({ size = "md", showText = true }: { size?: "sm" | "md" | "lg"; showText?: boolean }) {
  const sizeMap = {
    sm: { icon: 24, text: "text-lg" },
    md: { icon: 32, text: "text-2xl" },
    lg: { icon: 48, text: "text-4xl" },
  }

  const { icon, text } = sizeMap[size]

  return (
    <div className="flex items-center gap-2">
      <div className="relative inline-flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 rounded-full shadow-lg blur-md"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 rounded-full shadow-2xl"></div>
        <svg
          width={icon}
          height={icon}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          {/* Modern whistle design */}
          <circle cx="24" cy="24" r="16" fill="white" opacity="0.15" />

          {/* Main whistle body */}
          <path
            d="M18 28C18 30.2091 20.0294 32 22.5 32H25.5C27.9706 32 30 30.2091 30 28V18C30 15.7909 27.9706 14 25.5 14H22.5C20.0294 14 18 15.7909 18 18V28Z"
            fill="white"
          />

          {/* Whistle mouthpiece */}
          <path d="M20 14V12C20 10.8954 20.8954 10 22 10H26C27.1046 10 28 10.8954 28 12V14" fill="white" />

          {/* Sound waves - modern minimal style */}
          <circle cx="34" cy="20" r="2" fill="white" opacity="0.8" />
          <circle cx="38" cy="20" r="2.5" fill="white" opacity="0.6" />
          <circle cx="34" cy="28" r="2" fill="white" opacity="0.8" />
          <circle cx="38" cy="28" r="2.5" fill="white" opacity="0.6" />
        </svg>
      </div>

      {/* Text */}
      {showText && <span className={`${text} font-bold text-white`}>Whistle</span>}
    </div>
  )
}

export default WhistleLogo

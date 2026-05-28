export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="w-10 h-10 bg-gradient-to-tr from-black to-gray-800 rounded flex items-center justify-center">
        <span className="text-white font-light">VL</span>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-xl font-light tracking-tight text-white">VL</span>
        <span className="text-[10px] tracking-wider text-muted-foreground uppercase">Autopeças</span>
      </div>
    </div>
  )
}

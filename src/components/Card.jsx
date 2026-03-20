export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-card-bg rounded-2xl p-6 shadow-lg border border-white/10 hover:border-neon-cyan/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-neon-cyan/20 ${className}`}>
      {children}
    </div>
  );
}

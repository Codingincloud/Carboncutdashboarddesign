import { useTheme } from '../contexts/ThemeContext';

export function AnimatedBackground() {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Animated gradient orbs */}
      <div
        className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 animate-float ${
          theme === 'dark' ? 'bg-emerald-500' : 'bg-emerald-400'
        }`}
        style={{
          animation: 'float 20s ease-in-out infinite',
        }}
      ></div>
      <div
        className={`absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 animate-float-delayed ${
          theme === 'dark' ? 'bg-green-500' : 'bg-green-400'
        }`}
        style={{
          animation: 'float 25s ease-in-out infinite 5s',
        }}
      ></div>
      <div
        className={`absolute top-1/2 left-1/2 w-64 h-64 rounded-full blur-3xl opacity-10 animate-pulse-slow ${
          theme === 'dark' ? 'bg-teal-500' : 'bg-teal-400'
        }`}
      ></div>

      {/* Animated grid pattern */}
      <div
        className={`absolute inset-0 opacity-[0.15] ${
          theme === 'dark' ? 'bg-grid-dark' : 'bg-grid-light'
        }`}
        style={{
          backgroundImage: `radial-gradient(${
            theme === 'dark' ? 'rgba(52, 211, 153, 0.3)' : 'rgba(16, 185, 129, 0.3)'
          } 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      ></div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -30px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-40px, 30px) scale(1.1);
          }
          66% {
            transform: translate(30px, -20px) scale(0.9);
          }
        }

        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}

"use client";

import { motion } from 'framer-motion';

// Treble Clef Illustration
export function TrebleClefIllustration() {
  return (
    <motion.svg
      viewBox="0 0 100 140"
      className="w-16 h-24"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Staff lines */}
      {[30, 45, 60, 75, 90].map((y, i) => (
        <motion.line
          key={i}
          x1="10" y1={y} x2="90" y2={y}
          stroke="#94a3b8"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.3, delay: i * 0.1 }}
        />
      ))}
      {/* Treble Clef Symbol */}
      <motion.text
        x="30"
        y="95"
        fontSize="70"
        fill="url(#trebleGradient)"
        fontFamily="serif"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        𝄞
      </motion.text>
      <defs>
        <linearGradient id="trebleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

// Bass Clef Illustration
export function BassClefIllustration() {
  return (
    <motion.svg
      viewBox="0 0 100 140"
      className="w-16 h-24"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {[30, 45, 60, 75, 90].map((y, i) => (
        <motion.line
          key={i}
          x1="10" y1={y} x2="90" y2={y}
          stroke="#94a3b8"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.3, delay: i * 0.1 }}
        />
      ))}
      <motion.text
        x="25"
        y="80"
        fontSize="55"
        fill="url(#bassGradient)"
        fontFamily="serif"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        𝄢
      </motion.text>
      <defs>
        <linearGradient id="bassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

// Chord Illustration
export function ChordIllustration() {
  return (
    <motion.svg
      viewBox="0 0 120 140"
      className="w-20 h-28"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Staff */}
      {[40, 52, 64, 76, 88].map((y, i) => (
        <line key={i} x1="10" y1={y} x2="110" y2={y} stroke="#94a3b8" strokeWidth="1" />
      ))}
      {/* Chord notes */}
      {[88, 70, 52].map((y, i) => (
        <motion.g key={i}>
          <motion.ellipse
            cx="60"
            cy={y}
            rx="10"
            ry="7"
            fill="url(#chordGradient)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.15 }}
          />
          {/* Stem */}
          {i === 0 && (
            <motion.line
              x1="70"
              y1={y}
              x2="70"
              y2={y - 45}
              stroke="#1e293b"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3, delay: 0.6 }}
            />
          )}
        </motion.g>
      ))}
      <defs>
        <linearGradient id="chordGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

// Cadence Illustration (V-I progression)
export function CadenceIllustration() {
  return (
    <motion.svg
      viewBox="0 0 160 140"
      className="w-28 h-28"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Staff */}
      {[40, 52, 64, 76, 88].map((y, i) => (
        <line key={i} x1="10" y1={y} x2="150" y2={y} stroke="#94a3b8" strokeWidth="1" />
      ))}
      {/* V chord */}
      <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
        <ellipse cx="45" cy="82" rx="9" ry="6" fill="#f59e0b" />
        <ellipse cx="45" cy="64" rx="9" ry="6" fill="#f59e0b" />
        <ellipse cx="45" cy="46" rx="9" ry="6" fill="#f59e0b" />
        <text x="38" y="110" fontSize="14" fill="#64748b" fontWeight="bold">V</text>
      </motion.g>
      {/* Arrow */}
      <motion.path
        d="M 75 64 L 95 64"
        stroke="#6366f1"
        strokeWidth="3"
        fill="none"
        markerEnd="url(#arrowhead)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
      />
      {/* I chord */}
      <motion.g initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
        <ellipse cx="115" cy="88" rx="9" ry="6" fill="#10b981" />
        <ellipse cx="115" cy="70" rx="9" ry="6" fill="#10b981" />
        <ellipse cx="115" cy="52" rx="9" ry="6" fill="#10b981" />
        <text x="110" y="110" fontSize="14" fill="#64748b" fontWeight="bold">I</text>
      </motion.g>
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1" />
        </marker>
      </defs>
    </motion.svg>
  );
}

// Form Illustration (ABA structure)
export function FormIllustration() {
  return (
    <motion.div className="flex items-center gap-2">
      {['A', 'B', 'A'].map((section, i) => (
        <motion.div
          key={i}
          className={`w-12 h-16 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg ${
            section === 'A' ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : 'bg-gradient-to-br from-amber-500 to-orange-600'
          }`}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: i * 0.15, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.1 }}
        >
          {section}
        </motion.div>
      ))}
    </motion.div>
  );
}

// Composer Illustration
export function ComposerIllustration() {
  return (
    <motion.div
      className="relative w-20 h-20"
      initial={{ opacity: 0, rotate: -10 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full shadow-lg" />
      <motion.div
        className="absolute inset-2 bg-gradient-to-br from-slate-700 to-slate-900 rounded-full flex items-center justify-center"
        whileHover={{ scale: 1.05 }}
      >
        <span className="text-3xl">🎼</span>
      </motion.div>
      {/* Musical notes floating around */}
      {['♪', '♫', '♩'].map((note, i) => (
        <motion.span
          key={i}
          className="absolute text-indigo-500 text-sm"
          style={{
            top: i === 0 ? '-5px' : i === 1 ? '50%' : '70%',
            left: i === 0 ? '50%' : i === 1 ? '-10px' : '85%',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -5, 0] }}
          transition={{ delay: 0.5 + i * 0.2, duration: 2, repeat: Infinity }}
        >
          {note}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Keyboard Illustration
export function KeyboardIllustration() {
  const whiteKeys = [0, 1, 2, 3, 4, 5, 6];
  const blackKeys = [0, 1, 3, 4, 5];

  return (
    <motion.svg
      viewBox="0 0 140 80"
      className="w-32 h-20"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* White keys */}
      {whiteKeys.map((i) => (
        <motion.rect
          key={`white-${i}`}
          x={10 + i * 18}
          y="10"
          width="16"
          height="60"
          fill="white"
          stroke="#cbd5e1"
          strokeWidth="1"
          rx="2"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          style={{ transformOrigin: 'bottom' }}
        />
      ))}
      {/* Black keys */}
      {blackKeys.map((i, idx) => (
        <motion.rect
          key={`black-${idx}`}
          x={22 + i * 18}
          y="10"
          width="10"
          height="38"
          fill="url(#blackKeyGradient)"
          rx="1"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.3 + idx * 0.05, duration: 0.3 }}
          style={{ transformOrigin: 'top' }}
        />
      ))}
      <defs>
        <linearGradient id="blackKeyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

// Circle of Fifths Illustration
export function CircleOfFifthsIllustration() {
  const keys = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'];

  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="w-24 h-24"
      initial={{ opacity: 0, rotate: -30 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Outer circle */}
      <motion.circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="url(#circleGradient)"
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1 }}
      />
      {/* Key labels */}
      {keys.map((key, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x = 60 + 38 * Math.cos(angle);
        const y = 60 + 38 * Math.sin(angle);
        return (
          <motion.text
            key={key}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="9"
            fontWeight="bold"
            fill="#475569"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.05 }}
          >
            {key}
          </motion.text>
        );
      })}
      {/* Center decoration */}
      <motion.circle
        cx="60"
        cy="60"
        r="15"
        fill="url(#centerGradient)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: 'spring' }}
      />
      <text x="60" y="64" textAnchor="middle" fontSize="12" fill="white">5ths</text>
      <defs>
        <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="centerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

// Get illustration by type
export function getIllustration(type?: string) {
  switch (type) {
    case 'trebleClef':
      return <TrebleClefIllustration />;
    case 'bassClef':
      return <BassClefIllustration />;
    case 'chord':
      return <ChordIllustration />;
    case 'cadence':
      return <CadenceIllustration />;
    case 'form':
      return <FormIllustration />;
    case 'composer':
      return <ComposerIllustration />;
    case 'keyboard':
      return <KeyboardIllustration />;
    case 'circle':
      return <CircleOfFifthsIllustration />;
    default:
      return <TrebleClefIllustration />;
  }
}

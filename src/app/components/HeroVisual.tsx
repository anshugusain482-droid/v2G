import { motion } from 'motion/react';

export function HeroVisual() {
  return (
    <div className="relative w-full max-w-4xl mx-auto h-[500px] flex items-center justify-center">
      {/* Background Layer - Soft Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e3a8a" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Mid Layer - Energy Lines */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <svg width="100%" height="100%" viewBox="0 0 800 500" className="absolute inset-0">
          <defs>
            <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Flowing energy lines */}
          <motion.path
            d="M 0 250 Q 200 200 400 250 T 800 250"
            stroke="url(#energyGradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
          />
          <motion.path
            d="M 0 280 Q 200 330 400 280 T 800 280"
            stroke="url(#energyGradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>

      {/* Main Content - Car and Charging Station */}
      <div className="relative z-10 flex items-center justify-center gap-12">
        {/* Charging Station */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          {/* Station Body */}
          <div className="relative">
            <svg width="120" height="200" viewBox="0 0 120 200">
              <defs>
                <linearGradient id="stationGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f1f5f9" />
                  <stop offset="100%" stopColor="#e2e8f0" />
                </linearGradient>
                <filter id="stationShadow">
                  <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.15" floodColor="#1e3a8a"/>
                </filter>
              </defs>

              {/* Station base */}
              <rect x="30" y="20" width="60" height="160" rx="8" fill="url(#stationGradient)" filter="url(#stationShadow)" stroke="#cbd5e1" strokeWidth="1"/>

              {/* Screen */}
              <rect x="40" y="35" width="40" height="50" rx="4" fill="#1e3a8a" opacity="0.9"/>

              {/* Status indicators */}
              <circle cx="60" cy="100" r="4" fill="#10b981">
                <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="60" cy="115" r="4" fill="#10b981" opacity="0.5"/>
              <circle cx="60" cy="130" r="4" fill="#cbd5e1" opacity="0.3"/>
            </svg>

            {/* Charging Cable */}
            <motion.svg
              width="180"
              height="120"
              viewBox="0 0 180 120"
              className="absolute top-24 left-20"
              style={{ overflow: 'visible' }}
            >
              <defs>
                <linearGradient id="cableGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>

                {/* Energy pulse gradient */}
                <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0"/>
                  <stop offset="50%" stopColor="#10b981" stopOpacity="1"/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                </linearGradient>
              </defs>

              {/* Cable path */}
              <path
                d="M 0 20 Q 40 10, 80 20 T 160 30"
                stroke="url(#cableGradient)"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
              />

              {/* Energy pulse */}
              <circle
                r="4"
                fill="#10b981"
                filter="url(#glow)"
              >
                <animateMotion dur="2s" repeatCount="indefinite">
                  <mpath href="#cablePath"/>
                </animateMotion>
              </circle>
              <path id="cablePath" d="M 0 20 Q 40 10, 80 20 T 160 30" fill="none"/>
            </motion.svg>
          </div>

          {/* Battery Indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-md"
          >
            <div className="flex items-center gap-2">
              <div className="w-12 h-6 border-2 border-green-600 rounded relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 2, delay: 1.2, ease: "easeOut" }}
                  style={{ transformOrigin: "left" }}
                />
                <div className="absolute top-0 right-0 w-1 h-3 bg-green-600 transform translate-x-1.5 translate-y-1.5 rounded-r"/>
              </div>
              <span className="text-xs font-semibold text-green-600">Charging</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Electric Vehicle */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -8, 0]
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.3 },
            x: { duration: 0.8, delay: 0.3 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="relative"
        >
          <svg width="340" height="200" viewBox="0 0 340 200">
            <defs>
              {/* Car body gradient - modern metallic blue */}
              <linearGradient id="carGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="40%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1e40af" />
              </linearGradient>

              {/* Roof gradient - darker for depth */}
              <linearGradient id="roofGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>

              {/* Reflection gradient */}
              <linearGradient id="reflectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0"/>
                <stop offset="20%" stopColor="#ffffff" stopOpacity="0.5"/>
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.6"/>
                <stop offset="80%" stopColor="#ffffff" stopOpacity="0.5"/>
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
              </linearGradient>

              {/* Glass gradient - realistic tinted windows */}
              <linearGradient id="glassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bfdbfe" />
                <stop offset="50%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>

              {/* Shadow */}
              <filter id="carShadow">
                <feDropShadow dx="0" dy="10" stdDeviation="20" floodOpacity="0.25" floodColor="#1e3a8a"/>
              </filter>

              {/* Glow for energy elements */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Shadow under car */}
            <ellipse cx="170" cy="180" rx="110" ry="10" fill="#1e3a8a" opacity="0.2"/>

            {/* Car body */}
            <g filter="url(#carShadow)">
              {/* Main body - sleek modern SUV shape */}
              <path
                d="M 50 110 L 65 110 L 75 95 Q 82 85, 95 80 L 110 75 L 170 70 L 200 72 L 250 85 L 268 98 L 280 110 L 290 110 Q 295 110, 295 115 L 295 145 Q 295 150, 290 150 L 265 150 L 255 155 L 85 155 L 75 150 L 50 150 Q 45 150, 45 145 L 45 115 Q 45 110, 50 110 Z"
                fill="url(#carGradient)"
                stroke="#1e40af"
                strokeWidth="1.5"
              />

              {/* Roof/cabin - smooth aerodynamic design */}
              <path
                d="M 110 75 Q 118 55, 135 48 L 205 48 Q 220 48, 230 60 L 245 78 Q 248 82, 245 85 L 200 72 L 110 75 Z"
                fill="url(#roofGradient)"
                stroke="#1e3a8a"
                strokeWidth="1.5"
              />

              {/* Front windshield */}
              <path
                d="M 120 72 Q 125 58, 138 52 L 185 52 L 192 62 L 192 70 L 120 73 Z"
                fill="url(#glassGradient)"
                opacity="0.85"
                stroke="#3b82f6"
                strokeWidth="0.5"
              />

              {/* Rear windshield */}
              <path
                d="M 197 70 L 203 54 Q 210 50, 220 52 L 238 68 L 245 78 L 200 72 Z"
                fill="url(#glassGradient)"
                opacity="0.85"
                stroke="#3b82f6"
                strokeWidth="0.5"
              />

              {/* Side window */}
              <path
                d="M 145 85 L 165 78 L 185 78 L 195 85 L 195 105 L 145 105 Z"
                fill="url(#glassGradient)"
                opacity="0.75"
                stroke="#3b82f6"
                strokeWidth="0.5"
              />

              {/* Body shine/reflection - premium look */}
              <path
                d="M 95 100 Q 140 92, 200 95 Q 250 98, 275 105 L 275 115 Q 250 108, 200 105 Q 140 102, 95 108 Z"
                fill="url(#reflectionGradient)"
                opacity="0.7"
              />

              {/* Lower body accent line */}
              <path
                d="M 70 135 L 270 135"
                stroke="#1e3a8a"
                strokeWidth="2"
                opacity="0.3"
              />

              {/* Charging port with LED */}
              <rect x="270" y="115" width="15" height="22" rx="3" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.5"/>
              <circle cx="277.5" cy="126" r="3" fill="#10b981" filter="url(#glow)">
                <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <rect x="273" y="120" width="9" height="2" rx="1" fill="#34d399" opacity="0.8"/>
              <rect x="273" y="125" width="9" height="2" rx="1" fill="#34d399" opacity="0.6"/>
              <rect x="273" y="130" width="9" height="2" rx="1" fill="#34d399" opacity="0.4"/>

              {/* Door lines */}
              <line x1="105" y1="80" x2="105" y2="150" stroke="#1e40af" strokeWidth="2" opacity="0.4"/>
              <line x1="170" y1="75" x2="170" y2="150" stroke="#1e40af" strokeWidth="2" opacity="0.4"/>
              <line x1="235" y1="85" x2="235" y2="150" stroke="#1e40af" strokeWidth="2" opacity="0.4"/>

              {/* Door handles */}
              <rect x="140" y="118" width="18" height="4" rx="2" fill="#cbd5e1" opacity="0.9"/>
              <rect x="205" y="118" width="18" height="4" rx="2" fill="#cbd5e1" opacity="0.9"/>

              {/* Side mirror */}
              <ellipse cx="95" cy="92" rx="8" ry="12" fill="url(#carGradient)" stroke="#1e40af" strokeWidth="1"/>
              <ellipse cx="96" cy="92" rx="5" ry="8" fill="#1e3a8a" opacity="0.6"/>
            </g>

            {/* Wheels - modern alloy design */}
            <g>
              {/* Front wheel */}
              <g>
                <circle cx="240" cy="155" r="22" fill="#1f2937" stroke="#374151" strokeWidth="2.5"/>
                <circle cx="240" cy="155" r="16" fill="#4b5563" stroke="#6b7280" strokeWidth="1.5"/>
                <circle cx="240" cy="155" r="11" fill="#374151"/>
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "240px", originY: "155px" }}
                >
                  <line x1="240" y1="141" x2="240" y2="169" stroke="#9ca3af" strokeWidth="2.5"/>
                  <line x1="226" y1="155" x2="254" y2="155" stroke="#9ca3af" strokeWidth="2.5"/>
                  <line x1="228" y1="143" x2="252" y2="167" stroke="#9ca3af" strokeWidth="2"/>
                  <line x1="228" y1="167" x2="252" y2="143" stroke="#9ca3af" strokeWidth="2"/>
                  <circle cx="240" cy="155" r="7" fill="#4b5563" stroke="#6b7280" strokeWidth="1"/>
                </motion.g>
                <circle cx="240" cy="155" r="5" fill="#e5e7eb"/>
              </g>

              {/* Rear wheel */}
              <g>
                <circle cx="100" cy="155" r="22" fill="#1f2937" stroke="#374151" strokeWidth="2.5"/>
                <circle cx="100" cy="155" r="16" fill="#4b5563" stroke="#6b7280" strokeWidth="1.5"/>
                <circle cx="100" cy="155" r="11" fill="#374151"/>
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "100px", originY: "155px" }}
                >
                  <line x1="100" y1="141" x2="100" y2="169" stroke="#9ca3af" strokeWidth="2.5"/>
                  <line x1="86" y1="155" x2="114" y2="155" stroke="#9ca3af" strokeWidth="2.5"/>
                  <line x1="88" y1="143" x2="112" y2="167" stroke="#9ca3af" strokeWidth="2"/>
                  <line x1="88" y1="167" x2="112" y2="143" stroke="#9ca3af" strokeWidth="2"/>
                  <circle cx="100" cy="155" r="7" fill="#4b5563" stroke="#6b7280" strokeWidth="1"/>
                </motion.g>
                <circle cx="100" cy="155" r="5" fill="#e5e7eb"/>
              </g>
            </g>

            {/* Headlights - modern LED design */}
            <g>
              <ellipse cx="292" cy="118" rx="4" ry="7" fill="#fef3c7" opacity="0.95"/>
              <ellipse cx="293" cy="118" rx="2" ry="5" fill="#fef9c3"/>
              <rect x="290" y="128" width="5" height="8" rx="1.5" fill="#fef3c7" opacity="0.8"/>
            </g>

            {/* Taillights - LED style */}
            <g>
              <rect x="46" y="115" width="4" height="12" rx="1.5" fill="#fca5a5" opacity="0.9"/>
              <rect x="47" y="117" width="2" height="3" rx="0.5" fill="#fee2e2"/>
              <rect x="47" y="122" width="2" height="3" rx="0.5" fill="#fee2e2"/>
            </g>

            {/* Front grille */}
            <rect x="285" y="110" width="8" height="6" rx="1" fill="#1e3a8a" opacity="0.7"/>
            <line x1="286" y1="111" x2="292" y2="111" stroke="#334155" strokeWidth="0.5"/>
            <line x1="286" y1="113" x2="292" y2="113" stroke="#334155" strokeWidth="0.5"/>
            <line x1="286" y1="115" x2="292" y2="115" stroke="#334155" strokeWidth="0.5"/>
          </svg>

          {/* Energy Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-white border border-blue-200 rounded-lg px-4 py-2 shadow-md"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500">
                <motion.div
                  className="w-full h-full rounded-full bg-green-400"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <span className="text-xs font-semibold text-blue-900">Connected</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Energy Flow Particles */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full"
            style={{
              left: `${20 + i * 12}%`,
              top: '50%',
              filter: 'blur(1px)'
            }}
            animate={{
              x: [0, 100, 200],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

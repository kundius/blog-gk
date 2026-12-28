import React from 'react'

import styles from './styles.module.css'

interface FlakeConfig {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
}

type FlakeStyle = React.CSSProperties & {
  '--flake-drift': string
  '--flake-opacity': number
}

const FLAKES: FlakeConfig[] = [
  { left: 2, size: 11, duration: 18, delay: -6, drift: 42, opacity: 0.55 },
  { left: 7, size: 8, duration: 22, delay: -14, drift: -28, opacity: 0.42 },
  { left: 11, size: 13, duration: 20, delay: -2, drift: 54, opacity: 0.62 },
  { left: 16, size: 9, duration: 24, delay: -18, drift: 32, opacity: 0.4 },
  { left: 21, size: 10, duration: 19, delay: -11, drift: -40, opacity: 0.5 },
  { left: 26, size: 14, duration: 23, delay: -9, drift: 46, opacity: 0.58 },
  { left: 31, size: 8, duration: 17, delay: -15, drift: -24, opacity: 0.45 },
  { left: 36, size: 11, duration: 25, delay: -4, drift: 38, opacity: 0.38 },
  { left: 41, size: 9, duration: 21, delay: -19, drift: -34, opacity: 0.52 },
  { left: 46, size: 12, duration: 26, delay: -12, drift: 28, opacity: 0.44 },
  { left: 51, size: 10, duration: 18, delay: -7, drift: -46, opacity: 0.56 },
  { left: 56, size: 8, duration: 23, delay: -20, drift: 30, opacity: 0.4 },
  { left: 61, size: 13, duration: 22, delay: -5, drift: -38, opacity: 0.6 },
  { left: 66, size: 9, duration: 20, delay: -16, drift: 44, opacity: 0.46 },
  { left: 71, size: 11, duration: 24, delay: -10, drift: -30, opacity: 0.5 },
  { left: 76, size: 8, duration: 19, delay: -3, drift: 36, opacity: 0.42 },
  { left: 81, size: 12, duration: 21, delay: -13, drift: -48, opacity: 0.58 },
  { left: 86, size: 9, duration: 25, delay: -8, drift: 26, opacity: 0.4 },
  { left: 91, size: 13, duration: 22, delay: -17, drift: -32, opacity: 0.54 },
  { left: 96, size: 10, duration: 18, delay: -1, drift: 34, opacity: 0.48 }
]

const getFlakeStyle = (flake: FlakeConfig): FlakeStyle => ({
  left: `${flake.left}%`,
  width: `${flake.size}px`,
  animationDuration: `${flake.duration}s`,
  animationDelay: `${flake.delay}s`,
  '--flake-drift': `${flake.drift}px`,
  '--flake-opacity': flake.opacity
})

export function Snowfall () {
  return (
    <div className={styles.snowfall} aria-hidden="true">
      {FLAKES.map((flake, index) => (
        <span key={index} className={styles.flake} style={getFlakeStyle(flake)} />
      ))}
    </div>
  )
}

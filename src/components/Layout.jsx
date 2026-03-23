import { useEffect } from 'react'
import { useAnimation } from '../hooks/useAnimation'
import DancingCat from './DancingCat'
import AnimationControls from './AnimationControls'
import styles from './Layout.module.css'

const DANCE_CYCLE = ['bounce', 'spin', 'wiggle', 'wave']

export default function Layout() {
  const { isPlaying, speed, danceStyle, toggle, changeSpeed, changeDanceStyle } = useAnimation()

  // Space bar toggles play/pause; Arrow keys cycle dance styles
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space') { e.preventDefault(); toggle() }
      if (e.code === 'ArrowRight') {
        const next = DANCE_CYCLE[(DANCE_CYCLE.indexOf(danceStyle) + 1) % DANCE_CYCLE.length]
        changeDanceStyle(next)
      }
      if (e.code === 'ArrowLeft') {
        const prev = DANCE_CYCLE[(DANCE_CYCLE.indexOf(danceStyle) + DANCE_CYCLE.length - 1) % DANCE_CYCLE.length]
        changeDanceStyle(prev)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [toggle, danceStyle, changeDanceStyle])

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>🐱 Dancing Cat</h1>
        <p className={styles.subtitle}>고양이가 춤을 춥니다!</p>
      </header>

      <DancingCat
        isPlaying={isPlaying}
        speed={speed}
        danceStyle={danceStyle}
        onCatClick={toggle}
      />

      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        danceStyle={danceStyle}
        onToggle={toggle}
        onSpeedChange={changeSpeed}
        onDanceChange={changeDanceStyle}
      />

      <p className={styles.hint}>
        Space로 정지/시작 &nbsp;|&nbsp; ← → 키로 댄스 변경 &nbsp;|&nbsp; 고양이를 클릭해도 돼요!
      </p>
    </main>
  )
}

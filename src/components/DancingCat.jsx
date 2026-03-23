import catSvg from '../assets/images/cat.svg'
import styles from './DancingCat.module.css'

const DANCE_STYLES = {
  bounce: styles.danceBounce,
  spin:   styles.danceSpin,
  wiggle: styles.danceWiggle,
  wave:   styles.danceWave,
}

export default function DancingCat({ isPlaying, speed, danceStyle, onCatClick }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${2 / speed}s`,
  }

  const containerClass = [
    styles.catContainer,
    DANCE_STYLES[danceStyle] ?? styles.danceBounce,
  ].join(' ')

  return (
    <div className={styles.stage}>
      {/* music notes */}
      {isPlaying && (
        <>
          <span className={`${styles.note} ${styles.note1}`}>♪</span>
          <span className={`${styles.note} ${styles.note2}`}>♫</span>
          <span className={`${styles.note} ${styles.note3}`}>♩</span>
          <span className={`${styles.note} ${styles.note4}`}>♬</span>
        </>
      )}

      <div
        className={containerClass}
        style={animationStyle}
        onClick={onCatClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.code === 'Enter' && onCatClick?.()}
        aria-label={isPlaying ? '클릭하여 정지' : '클릭하여 시작'}
        title={isPlaying ? '클릭하여 정지' : '클릭하여 시작'}
      >
        <img src={catSvg} alt="춤추는 고양이" className={styles.catImage} />
      </div>

      {/* shadow */}
      <div
        className={styles.shadow}
        style={{ animationPlayState: isPlaying ? 'running' : 'paused', animationDuration: `${2 / speed}s` }}
      />
    </div>
  )
}

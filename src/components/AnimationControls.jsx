import styles from './AnimationControls.module.css'

const DANCE_OPTIONS = [
  { value: 'bounce', label: '🐱 바운스' },
  { value: 'spin',   label: '💫 스핀' },
  { value: 'wiggle', label: '🎵 위글' },
  { value: 'wave',   label: '🌊 웨이브' },
]

const SPEED_OPTIONS = [
  { value: 0.5, label: '느리게' },
  { value: 1,   label: '보통' },
  { value: 2,   label: '빠르게' },
  { value: 3,   label: '초고속' },
]

export default function AnimationControls({ isPlaying, speed, danceStyle, onToggle, onSpeedChange, onDanceChange }) {
  return (
    <div className={styles.controls} role="region" aria-label="애니메이션 컨트롤">
      {/* Play / Pause */}
      <button
        className={`${styles.btn} ${styles.playBtn}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      {/* Dance style */}
      <div className={styles.group}>
        <span className={styles.label}>댄스 스타일</span>
        <div className={styles.btnRow}>
          {DANCE_OPTIONS.map(opt => (
            <button
              key={opt.value}
              className={`${styles.btn} ${styles.styleBtn} ${danceStyle === opt.value ? styles.active : ''}`}
              onClick={() => onDanceChange(opt.value)}
              aria-pressed={danceStyle === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Speed */}
      <div className={styles.group}>
        <span className={styles.label}>속도</span>
        <div className={styles.btnRow}>
          {SPEED_OPTIONS.map(opt => (
            <button
              key={opt.value}
              className={`${styles.btn} ${styles.speedBtn} ${speed === opt.value ? styles.active : ''}`}
              onClick={() => onSpeedChange(opt.value)}
              aria-pressed={speed === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

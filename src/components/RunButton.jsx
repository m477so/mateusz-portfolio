export default function RunButton({ cmd, onRun }) {
  return (
    <button className="run-btn" onClick={(e) => { e.stopPropagation(); onRun(cmd) }} title="Run in terminal">
      <span aria-hidden="true">›_</span> {cmd}
    </button>
  )
}

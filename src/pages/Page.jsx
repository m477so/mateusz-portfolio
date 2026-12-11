export default function Page({ kind, title, children }) {
  return (
    <div className="page">
      <p className="kind">{kind}</p>
      <h1 id="page-title" tabIndex={-1}>{title}</h1>
      {children}
    </div>
  )
}

import { prosperotv, prUrl } from './content'

export const Changes = () => (
  <ul className="changes">
    {prosperotv.changes.map((c) => (
      <li key={c.pr}>
        <h4>{c.title}</h4>
        {c.after && (
          <p className="ba">
            <span><i>Before</i>{c.before}</span>
            <span><i>After</i><b>{c.after}</b></span>
          </p>
        )}
        <p>{c.text}</p>
        <a href={prUrl(c.pr)}>Pull request #{c.pr}</a>
      </li>
    ))}
  </ul>
)

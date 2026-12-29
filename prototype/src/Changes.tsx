import { prosperotv, prUrl } from './content'

// `as` keeps heading levels in order wherever the list sits.
export const Changes = ({ as: H = 'h4' }: { as?: 'h3' | 'h4' }) => (
  <ul className="changes">
    {prosperotv.changes.map((c) => (
      <li key={c.pr}>
        <H>{c.title}</H>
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

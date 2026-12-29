import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { afterEach, expect, test } from 'vitest'
import { prosperotv, roles } from './content'
import { Site } from './Site'

afterEach(cleanup)

const guide = () => within(screen.getByRole('region', { name: /career guide/i }))
const heading = () => screen.getByRole('heading', { level: 1 }).textContent

test('opens on the introduction', () => {
  render(<Site />)
  expect(heading()).toBe('Kalvin Johnston')
})

test('a guide entry plays on the TV, and going back returns focus to it', async () => {
  const user = userEvent.setup()
  render(<Site />)
  const entry = guide().getByRole('button', { name: /^IC Markets/ })

  await user.click(entry)
  expect(heading()).toBe('IC Markets')
  expect(entry.getAttribute('aria-pressed')).toBe('true')

  await user.click(screen.getByRole('button', { name: 'Back to intro' }))
  expect(heading()).toBe('Kalvin Johnston')
  expect(document.activeElement).toBe(entry)
})

test('every role is in the guide and in the pre-rendered page', () => {
  const html = renderToString(<Site />)
  render(<Site />)
  for (const role of roles) {
    expect(guide().getAllByRole('button', { name: new RegExp(`^${role.org}`) }).length).toBeGreaterThan(0)
    for (const { dates } of role.titles) expect(html).toContain(dates)
  }
})

test('every ProsperoTV change links to its pull request', () => {
  render(<Site />)
  for (const { pr } of prosperotv.changes) {
    const link = screen.getByRole('link', { name: `Pull request #${pr}` })
    expect(link.getAttribute('href')).toBe(`https://github.com/ThatGuyKalvin/ProsperoTV/pull/${pr}`)
  }
})

test('navigation points at sections that exist', () => {
  const { container } = render(<Site />)
  for (const a of container.querySelectorAll('a[href^="#"]'))
    expect(container.querySelector(a.getAttribute('href')!), a.outerHTML).not.toBeNull()
})

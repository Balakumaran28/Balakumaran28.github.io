import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import HomePage from './page'

describe('portfolio hallway', () => {
  it('renders the real profile and seven-floor navigation', () => {
    render(<HomePage />)
    expect(screen.getByRole('heading', { name: /Balakumaran S S/i })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /scroll down to explore/i }).length).toBe(2)
    expect(screen.getAllByRole('heading', { name: /Hall of Fame/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: 'Contact me' })).toBeInTheDocument()
  })
})

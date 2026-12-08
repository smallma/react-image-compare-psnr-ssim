import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(cleanup)

test('renders the two-image comparison input at the application URL', () => {
  window.history.replaceState({}, '', '/tools/image-compare-psnr-ssim/')
  render(<App />)
  expect(screen.getByText("Drag 'n' drop TWO images")).toBeInTheDocument()
})

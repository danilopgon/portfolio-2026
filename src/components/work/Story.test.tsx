import { fireEvent, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import Story from './Story'

afterEach(() => vi.unstubAllGlobals())

it('keeps the central observation band proportional to height across resizes', () => {
  const margins: string[] = []
  const disconnect = vi.fn()
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(_: IntersectionObserverCallback, options: IntersectionObserverInit) {
        margins.push(options.rootMargin!)
      }
      observe = vi.fn()
      disconnect = disconnect
    }
  )
  vi.stubGlobal('innerWidth', 1440)
  vi.stubGlobal('innerHeight', 800)
  const { unmount } = render(
    <Story>
      <section>
        <div>Chapter</div>
      </section>
    </Story>
  )
  vi.stubGlobal('innerHeight', 640)
  fireEvent.resize(window)
  expect(margins).toEqual(['-320px 0px', '-256px 0px'])
  expect(disconnect).toHaveBeenCalledTimes(1)
  unmount()
  fireEvent.resize(window)
  expect(disconnect).toHaveBeenCalledTimes(2)
  expect(margins).toHaveLength(2)
})

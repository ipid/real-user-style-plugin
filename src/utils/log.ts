const PREFIX = '[Real User Origin Style]'

export const log = {
  trace: (...args: unknown[]) => {
    console.debug(PREFIX, ...args)
  },
  warn: (...args: unknown[]) => {
    console.warn(PREFIX, ...args)
  },
  err: (...args: unknown[]) => {
    console.error(PREFIX, ...args)
  },
}

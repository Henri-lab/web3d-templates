import { createGsapUiAdapter } from './adapters/ui-gsap'
import type { MotionRuntime } from './runtime/MotionProvider'

export function createBrowserMotionRuntime(): MotionRuntime {
  return {
    ui: createGsapUiAdapter(),
  }
}


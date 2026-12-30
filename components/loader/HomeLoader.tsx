'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface HomeLoaderProps {
  progress: number
  ready: boolean
  error: boolean
  onRetry: () => void
  onComplete: () => void
}

const HomeLoader = ({
  progress,
  ready,
  error,
  onRetry,
  onComplete,
}: HomeLoaderProps) => {
  const loaderRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (!progressRef.current) return

    gsap.to(progressRef.current, {
      width: `${progress}%`,
      duration: 0.5,
      ease: 'power2.out',
    })
  }, [progress])

  useEffect(() => {
    if (!ready || error) return

    let done = false
    const finish = () => {
      if (done) return
      done = true
      onComplete()
    }

    const animation = loaderRef.current
      ? gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          onComplete: finish,
        })
      : null

    // Ensure the page is never stuck behind the loader if the animation stalls.
    const timeout = window.setTimeout(finish, 1500)

    return () => {
      animation?.kill()
      window.clearTimeout(timeout)
    }
  }, [ready, error, onComplete])

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[99999] bg-bg-black text-white flex flex-col justify-end px-[6%] py-[5vh]"
    >
      {/* Main typography */}
      <div className="absolute inset-0 flex items-center justify-center px-[6%]">
        <div className="relative flex flex-col items-center">
          <h1 className="text-[clamp(4rem,12vw,12rem)] font-medium tracking-[-0.08em] leading-none">
            IDEASHOUSE<span className="text-white/40">.</span>
          </h1>

          <p className="absolute top-full mt-6 whitespace-nowrap text-xs tracking-[0.4em] uppercase text-white/40">
            {error
              ? 'Unable to load experience'
              : 'Creating digital experiences'}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              {error
                ? 'Connection interrupted'
                : ready
                  ? 'Preparing experience'
                  : 'Loading experience'}
            </p>
          </div>

          <span className="text-4xl font-light tabular-nums">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>

        <div className="w-full h-[1px] bg-white/20 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-white"
            style={{ width: '0%' }}
          />
        </div>

        {error && (
          <div className="mt-6 flex justify-between items-center">
            <p className="text-xs text-white/50">
              Please check your connection and try again.
            </p>

            <button
              onClick={onRetry}
              className="text-xs uppercase tracking-widest border-b border-white pb-1 hover:opacity-50 transition-opacity"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default HomeLoader

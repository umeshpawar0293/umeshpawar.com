import React, { Suspense, useState, useEffect, useRef, useCallback, useMemo } from 'react'
import gsap from 'gsap'
import { PROJECTS_DATA, BEHANCE_PROJECT, checkIsVideo, cleanAssetUrl } from '../data/projectsData'
import TransformBoundingBox from './TransformBoundingBox'
import { useIPadLandscape } from '../hooks/useIPadLandscape'
import { useIPadPortrait } from '../hooks/useIPadPortrait'

const ProjectPreview = React.lazy(() => import('./ProjectPreview'))

/**
 * WorkUI Component (Matching Reference Image Composition Strictly)
 *
 * Requirements:
 * 1. SCALE THE 9 BOXES / CARDS (3X LARGER):
 *    - Dominant, prominent card footprint matching reference screenshot composition.
 *    - Large, premium aspect ratio with rounded corners (#65676b placeholder / image).
 *    - Distinctive bottom-right docked notch with inverted fillets containing compact orange "View" button.
 * 2. SHIFT GRID + "WORK" TEXT TO MIDDLE (CLOSE TO CHARACTER):
 *    - Left block ("WORK" title + subtitle + 3x3 Grid) shifted away from screen left edge towards center/middle.
 *    - Text and Grid left edges strictly aligned (margin-left: 0).
 *    - Tight, intentional proximity to the 3D iMac and character desk area.
 * 3. FUNCTIONAL SCROLL INDICATOR LINE (GRID HEIGHT MATCH):
 *    - Vertical divider line height strictly matches 3x3 Grid top-to-bottom height (does not overshoot).
 *    - Real-time sliding orange pill tracking grid scroll progress (scrollTop / scrollHeight).
 *    - Interactive click & pointer drag-to-scrub along the track for real-time scrolling.
 * 4. CONTAINED SCROLL FOR 20+ PROJECTS:
 *    - Exactly 9 large cards (clean 3x3) visible initially.
 *    - Native scrollbar hidden; orange indicator pill acts as active tracker.
 *    - Smooth internal vertical scrolling & touchpad/mousewheel through 20+ projects without breaking page layout.
 */
const isBehanceProject = (p) =>
  Boolean(
    p?.isBehance ||
    p?.id === 'behance-portfolio' ||
    (p?.id && String(p.id).toLowerCase().includes('behance')) ||
    (p?.title && String(p.title).toLowerCase().includes('behance')) ||
    (p?.title && String(p.title).toLowerCase().includes('more work'))
  )

/**
 * WorkBackdropHeading Component
 * Renders the giant "WORK" heading in Layer 1 (BEHIND the 3D Canvas).
 * Strictly ONE SINGLE LINE, centered behind the 3D character's head,
 * matching the exact typographic composition and vertical baseline of ABOUT ME and LET'S TALK.
 */
export function WorkBackdropHeading({ scrollProgress = 0 }) {
  const isIPadLandscape = useIPadLandscape()
  const applyCompactLandscape = isIPadLandscape
  const isIPadPortrait = useIPadPortrait()
  const applyCompactPortrait = isIPadPortrait
  // On Desktop, Tablet & Mobile, heading is unified inside the foreground content stage
  return null
}

/**
 * Social Media Megaphone Icon for "More Work" Showcase Card
 * High-res vector artwork with angled megaphone, sound broadcast waves,
 * thumbs-up circle badge, hashtag circle badge, heart, and sparkle accents.
 */
function SocialMegaphoneIcon({ className = '', style = {} }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      style={{
        display: 'block',
        overflow: 'visible',
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Megaphone Horn / Body */}
      <path
        d="M26 53 L36 47 L60 33 C63 31.5 67 33 67 37 L67 59 C67 63 63 64.5 60 63 L36 49 L26 43 Z"
        fill="rgba(204, 255, 0, 0.08)"
        stroke="#ccff00"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Megaphone Mouth Rim */}
      <ellipse
        cx="67"
        cy="48"
        rx="3.5"
        ry="13"
        fill="rgba(204, 255, 0, 0.15)"
        stroke="#ccff00"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
      {/* Middle Accent Band */}
      <path
        d="M42 43.5 L42 52.5"
        stroke="#ccff00"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* End Cap / Mouthpiece */}
      <path
        d="M26 43 C23 43 21 45 21 48 C21 51 23 53 26 53"
        fill="rgba(204, 255, 0, 0.15)"
        stroke="#ccff00"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Megaphone Handle */}
      <path
        d="M34 50 L30 68 C29.5 70.5 31.5 72.5 34 72 C35.5 71.7 36.5 70.5 37 69 L40 54"
        fill="rgba(204, 255, 0, 0.08)"
        stroke="#ccff00"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Broadcast Sound Waves */}
      <path
        d="M75 40 C78 44 78 52 75 56"
        stroke="#ccff00"
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M81 35 C86 42 86 54 81 61"
        stroke="#ccff00"
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M87 30 C94 40 94 56 87 66"
        stroke="#ccff00"
        strokeWidth="2.2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Thumbs-Up Circle Badge (Upper-Left) */}
      <circle
        cx="25"
        cy="24"
        r="11"
        fill="#004af2"
        stroke="#ccff00"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M23 28 L21 28 L21 23 L23 23 Z M23 25 L25 21 C25.8 19.8 27.2 20.2 27 21.8 L26.6 23.5 L29 23.5 C29.8 23.5 30.2 24.2 30 25 L28.8 28 C28.6 28.5 28 28.8 27.5 28.8 L23 28.8"
        fill="#ccff00"
        stroke="#ccff00"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />

      {/* Hashtag # Circle Badge (Lower-Right) */}
      <circle
        cx="71"
        cy="74"
        r="11"
        fill="#004af2"
        stroke="#ccff00"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M68 69 L67 79 M73 69 L72 79 M65 72 L76 72 M64 76 L75 76"
        stroke="#ccff00"
        strokeWidth="1.8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      {/* Floating Heart (Top) */}
      <path
        d="M50 17 C50 14 47 12 44.5 14 C42 16 42 18.5 45 21.5 L50 26 L55 21.5 C58 18.5 58 16 55.5 14 C53 12 50 14 50 17 Z"
        fill="#ccff00"
      />

      {/* Floating Sparkles / Plus signs */}
      <path
        d="M12 42 L16 42 M14 40 L14 44"
        stroke="#ccff00"
        strokeWidth="1.8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M88 20 L92 20 M90 18 L90 22"
        stroke="#ccff00"
        strokeWidth="1.8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M46 76 L50 76 M48 74 L48 78"
        stroke="#ccff00"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export default function WorkUI({
  scrollProgress = 0,
  onPreviewOpenChange,
  onCharacterDragDown,
  onCharacterTouchStart,
  onCharacterTouchMove,
  onCharacterTouchEnd,
}) {
  const isIPadLandscape = useIPadLandscape()
  const applyCompactLandscape = isIPadLandscape
  const isIPadPortrait = useIPadPortrait()
  const applyCompactPortrait = isIPadPortrait
  const [previewProject, setPreviewProject] = useState(null)
  const [scrollProgressPct, setScrollProgressPct] = useState(0)

  // Mobile 3D Coverflow / Flanked Deck state & gesture refs
  const [activeDeckIndex, setActiveDeckIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDeckDragging, setIsDeckDragging] = useState(false)

  const touchStartXRef = useRef(0)
  const touchStartYRef = useRef(0)
  const touchStartTimeRef = useRef(0)
  const touchDirectionRef = useRef(null)
  const hasDraggedCardRef = useRef(false)
  const dragOffsetRef = useRef(0)

  const gridRef = useRef(null)
  const trackerTrackRef = useRef(null)
  const isDraggingTracker = useRef(false)

  // Drag-to-scroll state for the grid container
  const isPointerDownOnGrid = useRef(false)
  const gridDragStartY = useRef(0)
  const gridTouchStartY = useRef(0)
  const gridDragStartScroll = useRef(0)
  const hasDraggedGrid = useRef(false)

  // Determine if we are actively in the WORK section (HOME: 0.0, ABOUT: 0.333, WORK: 0.667, CONTACT: 1.0)
  const isWorkActive = scrollProgress >= 0.48 && scrollProgress < 0.85

  // Velocity skew and cascade entry states
  const [gridSkewY, setGridSkewY] = useState(0)
  const lastGridScrollTop = useRef(0)
  const skewTweenRef = useRef(null)
  const hasAnimatedWorkRef = useRef(false)

  // Filter out external Behance / More Work link from the fullscreen modal carousel
  const filteredProjectsForPreview = useMemo(
    () => PROJECTS_DATA.filter((p) => !isBehanceProject(p)),
    []
  )

  const hasPreloadedThumbnailsRef = useRef(false)

  // Defer preloading project thumbnail images until Work section is active
  // so they never compete with initial Hero 3D character and mobile .webm bandwidth
  useEffect(() => {
    if (!isWorkActive || hasPreloadedThumbnailsRef.current) return
    hasPreloadedThumbnailsRef.current = true
    PROJECTS_DATA.forEach((project) => {
      if (project.thumbnail && !checkIsVideo(project.thumbnail)) {
        const img = new Image()
        img.src = cleanAssetUrl(project.thumbnail)
      }
    })
  }, [isWorkActive])

  // Staggered Entry Cascade: animate cards on entering Work (desktop only)
  useEffect(() => {
    if (isWorkActive && !hasAnimatedWorkRef.current) {
      hasAnimatedWorkRef.current = true
      const cards = document.querySelectorAll('.work-grid-3col .work-project-card')
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 50,
            scale: 0.94,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.06,
            duration: 0.7,
            ease: 'back.out(1.2)',
          }
        )
      }
    } else if (!isWorkActive) {
      hasAnimatedWorkRef.current = false
    }
  }, [isWorkActive])

  // Notify parent of modal open/close for scroll locks and character drag control
  useEffect(() => {
    onPreviewOpenChange?.(Boolean(previewProject && isWorkActive))
  }, [previewProject, isWorkActive, onPreviewOpenChange])

  // STRICT GUARD: If user navigates away from Work section, immediately close any active preview
  useEffect(() => {
    if (!isWorkActive && previewProject) {
      console.log("Closing modal triggered by: WorkUI !isWorkActive guard", { scrollProgress, isWorkActive, projectId: previewProject?.id })
      setPreviewProject(null)
    }
  }, [isWorkActive, previewProject, scrollProgress])

  // Work section active range: enters at 0.48, fully visible 0.60 - 0.74, fades out 0.74 - 0.88
  let opacity = 0
  if (scrollProgress >= 0.48 && scrollProgress <= 0.88) {
    if (scrollProgress < 0.60) {
      opacity = (scrollProgress - 0.48) / 0.12
    } else if (scrollProgress <= 0.74) {
      opacity = 1
    } else {
      opacity = 1 - (scrollProgress - 0.74) / 0.14
    }
  }

  const isInteractive = isWorkActive && opacity > 0.5
  const isWorkVisible = isWorkActive && opacity > 0.01
  const translateY = (1 - opacity) * 16

  const containerStyle = {
    opacity,
    transform: `translateY(${translateY}px)`,
    pointerEvents: 'none',
    visibility: isWorkVisible ? 'visible' : 'hidden',
    display: isWorkVisible ? 'flex' : 'none',
    transition: 'opacity 0.16s ease-out, transform 0.16s ease-out',
  }

  // Real-time functional scroll tracking for the vertical divider indicator + velocity skew
  const handleGridScroll = useCallback((e) => {
    const el = e.currentTarget
    const maxScroll = el.scrollHeight - el.clientHeight
    if (maxScroll > 0) {
      const pct = Math.min(Math.max(el.scrollTop / maxScroll, 0), 1)
      setScrollProgressPct(pct)
    } else {
      setScrollProgressPct(0)
    }

    // Scroll Velocity Skew (clamped to ±3deg, springs back to 0deg)
    const deltaY = el.scrollTop - lastGridScrollTop.current
    lastGridScrollTop.current = el.scrollTop
    const rawSkew = Math.max(-3, Math.min(3, deltaY * 0.08))

    if (skewTweenRef.current) skewTweenRef.current.kill()
    setGridSkewY(rawSkew)
    skewTweenRef.current = gsap.to(
      { val: rawSkew },
      {
        val: 0,
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: function () {
          setGridSkewY(this.targets()[0].val)
        },
      }
    )
  }, [])

  // Prevent grid mousewheel scrolling from bubbling to window scroll transitions
  const handleGridWheel = (e) => {
    if (e.target.closest('.ppt-scroll-container') || e.target.closest('.project-modal-scroll')) {
      return
    }
    e.stopPropagation()
  }

  // Interactive scrubber: updates grid scroll and indicator pill in real time
  const updateScrollFromTrackerY = useCallback((clientY) => {
    if (!gridRef.current || !trackerTrackRef.current) return
    const rect = trackerTrackRef.current.getBoundingClientRect()
    const pillH = 42
    const availableTrack = rect.height - pillH
    if (availableTrack <= 0) return

    const clickY = clientY - rect.top - pillH / 2
    const ratio = Math.min(Math.max(clickY / availableTrack, 0), 1)
    const maxScroll = gridRef.current.scrollHeight - gridRef.current.clientHeight

    gridRef.current.scrollTop = ratio * maxScroll
    setScrollProgressPct(ratio)
  }, [])

  // Pointer down on vertical tracker track: starts dragging/scrubbing immediately
  const handleTrackerPointerDown = (e) => {
    e.stopPropagation()
    e.preventDefault()
    isDraggingTracker.current = true
    updateScrollFromTrackerY(e.clientY)

    const handlePointerMove = (moveEvent) => {
      if (!isDraggingTracker.current) return
      updateScrollFromTrackerY(moveEvent.clientY)
    }

    const handlePointerUp = () => {
      isDraggingTracker.current = false
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
  }

  // Optional tactile drag-to-scroll on grid container (desktop only: >= 1024px)
  const handleGridPointerDown = (e) => {
    if (window.innerWidth < 1024) return // Natural touch scroll on mobile
    if (e.button !== 0) return
    isPointerDownOnGrid.current = true
    hasDraggedGrid.current = false
    gridDragStartY.current = e.clientY
    gridDragStartScroll.current = gridRef.current ? gridRef.current.scrollTop : 0
  }

  const handleGridPointerMove = (e) => {
    if (window.innerWidth < 1024) return
    if (!isPointerDownOnGrid.current || !gridRef.current) return
    const deltaY = e.clientY - gridDragStartY.current
    if (Math.abs(deltaY) > 5) {
      hasDraggedGrid.current = true
    }
    if (hasDraggedGrid.current) {
      gridRef.current.scrollTop = gridDragStartScroll.current - deltaY
    }
  }

  const handleGridPointerUp = () => {
    if (window.innerWidth < 1024) return
    isPointerDownOnGrid.current = false
    setTimeout(() => {
      hasDraggedGrid.current = false
    }, 60)
  }

  // Advance to next project in 3D coverflow (bounded strictly within [0, PROJECTS_DATA.length - 1])
  const handleNextCard = useCallback(() => {
    setActiveDeckIndex((prev) => Math.min(PROJECTS_DATA.length - 1, prev + 1))
    setDragOffset(0)
  }, [])

  // Go to previous project in 3D coverflow (bounded strictly within [0, PROJECTS_DATA.length - 1])
  const handlePrevCard = useCallback(() => {
    setActiveDeckIndex((prev) => Math.max(0, prev - 1))
    setDragOffset(0)
  }, [])

  // Touch Gesture handlers for 3D Coverflow swipe
  const handleDeckTouchStart = useCallback((e) => {
    // Note: Do NOT stopPropagation so touchstart bubbles to window for section navigation
    const touch = e.touches[0]
    if (!touch) return
    touchStartXRef.current = touch.clientX
    touchStartYRef.current = touch.clientY
    touchStartTimeRef.current = Date.now()
    touchDirectionRef.current = null
    hasDraggedCardRef.current = false
    dragOffsetRef.current = 0
    setDragOffset(0)
  }, [])

  const handleDeckTouchMove = useCallback((e) => {
    const touch = e.touches[0]
    if (!touch) return
    const dx = touch.clientX - touchStartXRef.current
    const dy = touch.clientY - touchStartYRef.current

    if (!touchDirectionRef.current) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        if (Math.abs(dy) >= Math.abs(dx)) {
          touchDirectionRef.current = 'vertical'
        } else {
          touchDirectionRef.current = 'horizontal'
          setIsDeckDragging(true)
        }
      }
    }

    if (touchDirectionRef.current === 'vertical') {
      // Allow vertical page scroll without interference; do not lock or preventDefault
      return
    }

    if (touchDirectionRef.current === 'horizontal') {
      if (e.cancelable) e.preventDefault()
      e.stopPropagation()
      if (Math.abs(dx) > 8) {
        hasDraggedCardRef.current = true
      }
      let clampedDx = dx
      if (
        (activeDeckIndex === 0 && dx > 0) ||
        (activeDeckIndex === PROJECTS_DATA.length - 1 && dx < 0)
      ) {
        clampedDx = dx * 0.28 // Subtle boundary resistance at carousel edges
      }
      dragOffsetRef.current = clampedDx
      setDragOffset(clampedDx)
    }
  }, [activeDeckIndex])

  const handleDeckTouchEnd = useCallback((e) => {
    if (touchDirectionRef.current === 'horizontal') {
      e?.stopPropagation?.()
      const dt = Math.max(1, Date.now() - touchStartTimeRef.current)
      const currentOffset = dragOffsetRef.current
      const velocityX = currentOffset / dt
      const SWIPE_DIST_THRESHOLD = 35 // px - snappy responsive threshold
      const VELOCITY_THRESHOLD = 0.18 // px/ms

      if (currentOffset < -SWIPE_DIST_THRESHOLD || velocityX < -VELOCITY_THRESHOLD) {
        // Swiping LEFT moves Next card to center (bounded at max index)
        setActiveDeckIndex((prev) => Math.min(PROJECTS_DATA.length - 1, prev + 1))
      } else if (currentOffset > SWIPE_DIST_THRESHOLD || velocityX > VELOCITY_THRESHOLD) {
        // Swiping RIGHT moves Previous card to center (bounded at index 0)
        setActiveDeckIndex((prev) => Math.max(0, prev - 1))
      }
      setTimeout(() => {
        hasDraggedCardRef.current = false
      }, 60)
    } else {
      // Vertical swipe or quick tap: DO NOT stop propagation so page scroll / section navigation proceeds
      hasDraggedCardRef.current = false
    }

    setIsDeckDragging(false)
    dragOffsetRef.current = 0
    setDragOffset(0)
    touchDirectionRef.current = null
  }, [])

  // Card click handler: Tapping flanking cards directly centers them; tapping center card opens preview
  const handleCardClick = useCallback((offset, project, e) => {
    if (e) {
      if (e.cancelable) e.preventDefault()
      e.stopPropagation()
    }
    if (hasDraggedCardRef.current) return
    if (offset !== 0) {
      setActiveDeckIndex((prev) => Math.max(0, Math.min(PROJECTS_DATA.length - 1, prev + offset)))
      setDragOffset(0)
    } else if (offset === 0) {
      if (isBehanceProject(project)) {
        window.open('https://www.behance.net/umesh_pawar', '_blank', 'noopener,noreferrer')
        return
      }
      console.log("Opening project:", project.id, "(from mobile deck click)")
      setPreviewProject(project)
    }
  }, [])

  const handleClosePreview = useCallback((reason = "WorkUI handleClosePreview") => {
    console.log("Closing modal triggered by:", reason)
    setPreviewProject(null)
  }, [])

  const handleSelectProject = useCallback((nextP) => {
    console.log("Opening project:", nextP.id, "(from handleSelectProject)")
    setPreviewProject(nextP)
  }, [])

  return (
    <>
      <section
        id="work"
        className="work-foreground-overlay"
        style={containerStyle}
        aria-label="Selected Work by Umesh Pawar"
      >
        {/* Desktop View: Preserved strictly for min-width: 1024px */}
        <div
          className="work-desktop-stage"
          style={{
            pointerEvents: isInteractive ? 'auto' : 'none',
            ...(applyCompactLandscape || applyCompactPortrait
              ? {}
              : {
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100dvh',
                  minHeight: '100vh',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'flex-start',
                  paddingTop: 'var(--safe-top-clearance)',
                  paddingBottom: 'var(--safe-bottom-clearance)',
                  boxSizing: 'border-box',
                }),
          }}
        >
          {/* Main Content Stage: Left-anchored position, clear of the 3D character on the right */}
          <div
            className="work-content-stage"
            style={
              applyCompactLandscape || applyCompactPortrait
                ? {
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    pointerEvents: 'none',
                    paddingTop: 0,
                    marginTop: 0,
                    transform: 'none',
                  }
                : {
                    position: 'fixed',
                    top: 'calc(50% + 10px)',
                    left: 'var(--work-grid-left)',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: 'fit-content',
                    maxHeight: 'calc(100dvh - 170px)',
                    padding: 0,
                    margin: 0,
                    pointerEvents: 'none',
                    boxSizing: 'border-box',
                    zIndex: 30,
                  }
            }
          >
            <div
              className="work-left-pane flex flex-col items-center w-fit"
              style={
                applyCompactLandscape
                  ? {
                      position: 'absolute',
                      top: '50%',
                      left: '15.5vw',
                      transform: 'translateY(-50%) scale(0.82)',
                      transformOrigin: 'left center',
                      margin: 0,
                      padding: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 20,
                      width: '505px',
                      maxWidth: '505px',
                    }
                  : applyCompactPortrait
                  ? {
                      position: 'fixed',
                      left: '12vw',
                      top: '50%',
                      transform: 'translateY(-50%) scale(0.78)',
                      transformOrigin: 'left center',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '540px',
                      maxWidth: '540px',
                      margin: 0,
                      padding: 0,
                      zIndex: 20,
                    }
                  : {
                      position: 'relative',
                      top: 'auto',
                      bottom: 'auto',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 'fit-content',
                      height: 'auto',
                      margin: '0 auto',
                      padding: 0,
                      transform: 'none',
                      zIndex: 30,
                    }
              }
            >
              {/* WORK heading: Horizontally centered relative to the single glass box below */}
              <h2
                className="work-heading has-transform-box sharp-isometric-shadow neon-long-shadow select-text text-center mx-auto"
                style={{
                  pointerEvents: 'auto',
                  userSelect: 'text',
                  WebkitUserSelect: 'text',
                  ...(applyCompactLandscape
                    ? {
                        position: 'relative',
                        top: 'auto',
                        left: 'auto',
                        transform: 'none',
                        fontSize: '5.6rem',
                        lineHeight: 0.95,
                        whiteSpace: 'nowrap',
                        textAlign: 'center',
                        width: '100%',
                        marginTop: 0,
                        marginBottom: '0.75rem',
                        paddingBottom: '0.2rem',
                        flexShrink: 0,
                        zIndex: 25,
                        letterSpacing: '0.04em',
                      }
                    : applyCompactPortrait
                    ? {
                        position: 'relative',
                        top: 'auto',
                        left: 'auto',
                        transform: 'none',
                        fontSize: 'clamp(5.5rem, 9vw, 8rem)',
                        lineHeight: 0.90,
                        whiteSpace: 'nowrap',
                        textAlign: 'center',
                        width: '100%',
                        margin: '0 auto 0.75rem auto',
                        flexShrink: 0,
                        zIndex: 25,
                        letterSpacing: '0.04em',
                      }
                    : {}),
                }}
                onPointerDown={(e) => e.stopPropagation()}
              >
                WORK
                <TransformBoundingBox />
              </h2>

              {/* Unified Expanded Glass Box: Subtitle text on top, project grid directly beneath */}
              <div
                className="work-glass-container work-unified-glass-box flex flex-col items-center pt-5 md:pt-6 px-6 md:px-8 pb-6 md:pb-7 mt-2 md:mt-3 rounded-3xl w-fit mx-auto relative z-30 select-text"
                style={{
                  pointerEvents: isWorkActive ? 'auto' : 'none',
                  ...(applyCompactLandscape
                    ? {
                        position: 'relative',
                        top: 'auto',
                        left: 'auto',
                        transform: 'none',
                        margin: 0,
                        marginTop: '0px',
                        width: '480px',
                        maxWidth: '480px',
                        padding: '0.85rem 1.15rem',
                        height: 'fit-content',
                        minHeight: 0,
                        maxHeight: 'none',
                        flex: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        boxSizing: 'border-box',
                      }
                    : applyCompactPortrait
                    ? {
                        position: 'relative',
                        top: 'auto',
                        left: 'auto',
                        transform: 'none',
                        margin: 0,
                        marginTop: '0px',
                        width: '540px',
                        maxWidth: '540px',
                        padding: '0.85rem 1.15rem',
                        height: 'fit-content',
                        minHeight: 0,
                        maxHeight: 'none',
                        flex: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        boxSizing: 'border-box',
                      }
                    : {}),
                }}
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              >
                {/* Top Text Block - Flex column with explicit top spacing and strict gap-2 separation */}
                <div
                  className="work-unified-text-top flex flex-col items-center gap-2 pt-1 mb-3 w-full select-text"
                  style={{
                    pointerEvents: isWorkActive ? 'auto' : 'none',
                    userSelect: 'text',
                    WebkitUserSelect: 'text',
                    ...(applyCompactLandscape
                      ? {
                          paddingTop: 0,
                          marginBottom: '0.3rem',
                          gap: '0.1rem',
                          flexShrink: 0,
                        }
                      : {}),
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <p
                    className="text-white font-bold text-sm md:text-base leading-normal text-center select-text cursor-text m-0"
                    style={{
                      fontFamily: "var(--font-primary, 'Archivo', sans-serif)",
                      pointerEvents: 'auto',
                      userSelect: 'text',
                      WebkitUserSelect: 'text',
                      margin: 0,
                      ...(applyCompactLandscape
                        ? {
                            whiteSpace: 'nowrap',
                            wordBreak: 'keep-all',
                            fontSize: 'clamp(10px, 0.8vw, 11.5px)',
                            letterSpacing: '-0.015em',
                          }
                        : applyCompactPortrait
                        ? {
                            whiteSpace: 'nowrap',
                            wordBreak: 'keep-all',
                            fontSize: '0.75rem',
                          }
                        : {}),
                    }}
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    Briefs that walked in ordinary, campaigns that walked out sharp.
                  </p>
                  <p
                    className="text-zinc-400 font-normal text-xs md:text-sm leading-normal text-center select-text cursor-text m-0"
                    style={{
                      fontFamily: "var(--font-primary, 'Archivo', sans-serif)",
                      pointerEvents: 'auto',
                      userSelect: 'text',
                      WebkitUserSelect: 'text',
                      margin: 0,
                      ...(applyCompactLandscape
                        ? {
                            fontSize: '9.5px',
                            lineHeight: 1.15,
                            margin: 0,
                          }
                        : {}),
                    }}
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    (Scroll down, yahan chai, tears, aur approved revisions ka display hai.)
                  </p>
                </div>

                {/* Bottom Project Grid Wrapper with Scroll Tracker */}
                <div
                  className="work-grid-tracker-wrapper flex flex-row items-stretch gap-4 md:gap-5 w-fit relative flex-1 min-h-0"
                  style={
                    applyCompactLandscape
                      ? {
                          height: 'auto',
                          maxHeight: '380px',
                          overflowY: 'auto',
                          overflowX: 'hidden',
                          display: 'block',
                          paddingRight: '2px', // Eliminates right-side gap
                          // Custom scrollbar styling (WebKit & modern browsers):
                          scrollbarWidth: 'thin',
                          scrollbarColor: '#ccff00 rgba(255, 255, 255, 0.05)',
                          overscrollBehavior: 'contain',
                          overscrollBehaviorY: 'contain',
                          WebkitOverflowScrolling: 'touch',
                          touchAction: 'pan-y',
                          width: '100%',
                        }
                      : applyCompactPortrait
                      ? {
                          height: 'auto',
                          maxHeight: '410px',
                          overflowY: 'auto',
                          overflowX: 'hidden',
                          display: 'block',
                          paddingRight: '2px',
                          scrollbarWidth: 'thin',
                          scrollbarColor: '#ccff00 rgba(255, 255, 255, 0.05)',
                          overscrollBehavior: 'contain',
                          overscrollBehaviorY: 'contain',
                          WebkitOverflowScrolling: 'touch',
                          touchAction: 'pan-y',
                          width: '100%',
                        }
                      : undefined
                  }
                  onWheel={(e) => {
                    e.stopPropagation()
                  }}
                  onTouchStart={(e) => {
                    e.stopPropagation()
                  }}
                  onTouchMove={(e) => {
                    e.stopPropagation()
                  }}
                  onTouchEnd={(e) => {
                    e.stopPropagation()
                  }}
                >
                  {/* 3-Column Project Grid */}
                  <div
                    className="work-grid-3col overscroll-y-contain"
                    ref={gridRef}
                    role="region"
                    aria-label="Selected Projects Grid"
                    style={{
                      pointerEvents: isInteractive ? 'auto' : 'none',
                      touchAction: 'pan-y',
                      alignContent: 'start',
                      alignItems: 'start',
                      transform: gridSkewY !== 0 ? `skewY(${gridSkewY.toFixed(2)}deg)` : undefined,
                      transformOrigin: 'center center',
                      transition: gridSkewY === 0 ? 'transform 0.25s ease-out' : undefined,
                      ...(applyCompactLandscape
                        ? {
                            display: 'grid',
                            alignContent: 'start',
                            alignItems: 'start',
                            gap: '8px',
                            rowGap: '8px',
                            columnGap: '8px',
                            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                            gridAutoRows: '120px',
                            gridTemplateRows: 'none',
                            width: '100%',
                            height: 'auto',
                            maxHeight: 'none',
                            minHeight: 0,
                            overflow: 'visible',
                            padding: '2px',
                            boxSizing: 'border-box',
                          }
                        : applyCompactPortrait
                        ? {
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                            gridAutoRows: 'max-content',
                            gridTemplateRows: 'none',
                            alignContent: 'start',
                            rowGap: '0.45rem',
                            columnGap: '0.45rem',
                            height: 'max-content',
                            minHeight: '0px',
                            width: '100%',
                            overflow: 'visible',
                            padding: '2px',
                            boxSizing: 'border-box',
                          }
                        : undefined),
                    }}
                    onScroll={handleGridScroll}
                    onWheel={handleGridWheel}
                    onPointerDown={handleGridPointerDown}
                    onPointerMove={handleGridPointerMove}
                    onPointerUp={handleGridPointerUp}
                    onPointerLeave={handleGridPointerUp}
                  >
                    {PROJECTS_DATA.map((project, i) => {
                      const isBehance = isBehanceProject(project)

                      if (isBehance) {
                        return (
                          <a
                            key={project.id || 'more-work-tile'}
                            href="https://www.behance.net/umesh_pawar"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="work-project-card work-more-work-card group bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-xl shadow-inner no-underline cursor-pointer flex flex-col justify-between"
                            aria-label="More Work on Behance"
                            style={{
                              textDecoration: 'none',
                              ...(applyCompactLandscape
                                ? {
                                    backdropFilter: 'none',
                                    WebkitBackdropFilter: 'none',
                                    backgroundColor: 'rgba(20, 20, 24, 0.85)',
                                    height: '120px',
                                    maxHeight: '120px',
                                    aspectRatio: 'auto',
                                  }
                                : applyCompactPortrait
                                ? {
                                    backdropFilter: 'none',
                                    WebkitBackdropFilter: 'none',
                                    backgroundColor: 'rgba(20, 20, 24, 0.85)',
                                    height: 'auto',
                                    aspectRatio: 'auto',
                                  }
                                : undefined),
                            }}
                            onPointerDown={(e) => {
                              e.stopPropagation?.()
                            }}
                            onClick={(e) => {
                              if (hasDraggedGrid.current) {
                                e.preventDefault?.()
                                e.stopPropagation?.()
                                return
                              }
                            }}
                          >
                            {/* Inner Media Window (Upper ~75%) */}
                            <div className="work-card-media-window work-more-work-media-window has-transform-box flex flex-col items-center justify-center relative overflow-hidden rounded-lg w-full flex-1">
                              <div className="flex flex-col items-center justify-center gap-1 sm:gap-1.5 p-2 text-center select-none pointer-events-none w-full h-full">
                                <SocialMegaphoneIcon className="work-more-work-megaphone-icon" />
                                <div className="flex flex-col items-center gap-0.5">
                                  <span className="work-more-work-label uppercase tracking-wider text-[11px] sm:text-[12px] leading-tight">
                                    MORE WORK
                                  </span>
                                  <span className="work-more-work-sub text-[7.5px] sm:text-[8.5px] uppercase leading-none">
                                    BEHANCE ARCHIVE
                                  </span>
                                </div>
                              </div>
                              <TransformBoundingBox />
                            </div>

                            {/* Bottom Header Bar (Lower ~25%) */}
                            <div className="work-card-bottom-bar flex items-center justify-between w-full pt-2 pb-1 px-1 gap-1.5 min-h-[38px]">
                              <div className="flex-1 min-w-0 pr-1 min-h-[30px] flex items-center">
                                <h3
                                  className="work-card-name font-['Archivo'] font-bold uppercase tracking-tight text-[11.5px] leading-[1.2] text-[#ccff00] line-clamp-2 text-wrap break-words m-0"
                                  title="MORE WORK"
                                >
                                  MORE WORK
                                </h3>
                              </div>
                              <div className="shrink-0 self-center">
                                <div
                                  className="work-card-arrow-btn shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-none p-0 shadow-sm bg-black text-[#ccff00] group-hover:bg-[#ccff00] group-hover:text-black transition-colors"
                                  aria-hidden="true"
                                >
                                  <span className="text-xs font-bold leading-none select-none" aria-hidden="true">↗</span>
                                </div>
                              </div>
                            </div>
                          </a>
                        )
                      }

                      return (
                        <article
                          key={project.id}
                          className="work-project-card bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-xl shadow-inner"
                          aria-label={project.title}
                          style={
                            applyCompactLandscape
                              ? {
                                  backdropFilter: 'none',
                                  WebkitBackdropFilter: 'none',
                                  backgroundColor: 'rgba(20, 20, 24, 0.85)',
                                  height: '120px',
                                  maxHeight: '120px',
                                  aspectRatio: 'auto',
                                }
                              : applyCompactPortrait
                              ? {
                                  backdropFilter: 'none',
                                  WebkitBackdropFilter: 'none',
                                  backgroundColor: 'rgba(20, 20, 24, 0.85)',
                                  height: 'auto',
                                  aspectRatio: 'auto',
                                }
                              : undefined
                          }
                          onPointerDown={(e) => {
                            e.stopPropagation?.()
                          }}
                          onClick={(e) => {
                            e.preventDefault?.()
                            e.stopPropagation?.()
                            if (hasDraggedGrid.current) return
                            console.log("Opening project:", project.id, "(from desktop grid card click)")
                            setPreviewProject(project)
                          }}
                        >
                          {/* Inner Thumbnail / Media Window (Upper ~75%) */}
                          <div className={`work-card-media-window has-transform-box ${project.thumbnailClass ? 'is-aspect-video' : ''}`}>
                            {project.thumbnail || project.image ? (
                              checkIsVideo(project.thumbnail || project.image) ? (
                                <video
                                  src={cleanAssetUrl(project.thumbnail || project.image)}
                                  autoPlay
                                  loop
                                  muted
                                  playsInline
                                  preload={isWorkActive ? 'metadata' : 'none'}
                                  className={`work-card-thumbnail ${project.thumbnailClass || ''}`}
                                  onLoadedMetadata={(e) => {
                                    e.currentTarget.play().catch(() => {})
                                  }}
                                />
                              ) : (
                                <img
                                  src={cleanAssetUrl(project.thumbnail || project.image)}
                                  alt={project.title}
                                  className={`work-card-thumbnail ${project.thumbnailClass || ''}`}
                                  loading="lazy"
                                  decoding="async"
                                  draggable={false}
                                  onError={(e) => {
                                    if (project.isBehance || project.id?.includes('behance')) {
                                      e.currentTarget.src = '/behance/Behance-Thumbnail.webp'
                                    }
                                  }}
                                />
                              )
                            ) : (
                              <div className="work-card-empty-media" aria-hidden="true" />
                            )}
                            <TransformBoundingBox />
                          </div>

                          {/* Bottom Header Bar (Lower ~25%) */}
                          <div className="work-card-bottom-bar flex items-center justify-between w-full pt-2 pb-1 px-1 gap-1.5 min-h-[38px]">
                            {/* Full Name Container - 2-line clamp with uniform height */}
                            <div className="flex-1 min-w-0 pr-1 min-h-[30px] flex items-center">
                              <h3
                                className="work-card-name font-['Archivo'] font-bold uppercase tracking-tight text-[11.5px] leading-[1.2] text-[#ccff00] line-clamp-2 text-wrap break-words m-0"
                                title={project.title || project.name}
                              >
                                {project.title || project.name}
                              </h3>
                            </div>

                            {/* Fixed Arrow Button - Stays vertically centered and pinned */}
                            <div className="shrink-0 self-center">
                              <button
                                type="button"
                                className="work-card-arrow-btn shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-none cursor-pointer p-0 transition-transform hover:scale-110 shadow-sm bg-black text-white"
                                onPointerDown={(e) => {
                                  e.stopPropagation?.()
                                }}
                                onClick={(e) => {
                                  e.preventDefault?.()
                                  e.stopPropagation?.()
                                  if (hasDraggedGrid.current) return
                                  console.log("Opening project:", project.id, "(from desktop arrow btn click)")
                                  setPreviewProject(project)
                                }}
                                aria-label={`Open preview for ${project.title || project.name}`}
                              >
                                <span className="text-xs font-bold leading-none select-none text-[#ccff00]" aria-hidden="true">→</span>
                              </button>
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>

                  {/* Vertical Divider Line with Real-Time Orange Scroll Progress Indicator */}
                  <div
                    className="work-vertical-scroll-tracker"
                    onPointerDown={handleTrackerPointerDown}
                    role="scrollbar"
                    aria-valuenow={Math.round(scrollProgressPct * 100)}
                    aria-label="Project Grid Scroll Indicator"
                    style={
                      applyCompactLandscape || applyCompactPortrait
                        ? { display: 'none' }
                        : undefined
                    }
                  >
                    <div className="work-tracker-track" ref={trackerTrackRef}>
                      <div
                        className="work-tracker-pill"
                        style={{
                          top: `calc(${scrollProgressPct * 100}% - ${scrollProgressPct * 42}px)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Area: Transparent zone where 3D Character sits and can be dragged */}
          <div
            className="work-character-zone"
            aria-label="Drag horizontally to rotate character"
            style={{ pointerEvents: isInteractive ? 'auto' : 'none' }}
            onPointerDown={onCharacterDragDown}
            onTouchStart={onCharacterTouchStart}
            onTouchMove={onCharacterTouchMove}
            onTouchEnd={onCharacterTouchEnd}
            onTouchCancel={onCharacterTouchEnd}
          />
        </div>

        {/* Mobile View: 3D Swipeable Card Stack Deck */}
        <div
          className="work-mobile-stage"
          style={{
            pointerEvents: 'none',
            display: isWorkVisible ? 'flex' : 'none',
            visibility: isWorkVisible ? 'visible' : 'hidden',
          }}
        >

          {/* Clean Mobile Work Intro: without glass background box, pure white, shifted upward */}
          <div
            className="work-mobile-header-block bg-transparent border-0 shadow-none backdrop-blur-none pt-1 sm:pt-1.5 pb-0 px-0 mb-3 -translate-y-1 sm:-translate-y-2 relative z-30 select-text text-center w-full max-w-full mx-auto h-auto overflow-visible"
            style={{
              pointerEvents: isWorkVisible ? 'auto' : 'none',
              userSelect: 'text',
              WebkitUserSelect: 'text',
              background: 'transparent',
              border: 'none',
              boxShadow: 'none',
              backdropFilter: 'none',
              WebkitBackdropFilter: 'none',
              padding: '4px 0 0 0',
              height: 'auto',
              overflow: 'visible',
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <p
              className="work-mobile-subtitle text-[10.67px] sm:text-[11.17px] font-bold text-white text-center tracking-tight whitespace-nowrap block w-full select-text m-0 pt-0.5 sm:pt-1 leading-[1.48] overflow-visible"
              style={{
                pointerEvents: 'auto',
                userSelect: 'text',
                WebkitUserSelect: 'text',
                cursor: 'text',
                margin: '0 auto',
                whiteSpace: 'nowrap',
                color: '#ffffff',
                lineHeight: '1.48',
                paddingTop: '2px',
                overflow: 'visible',
              }}
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
            >
              Briefs that walked in ordinary, campaigns that walked out sharp.
            </p>
            <p
              className="work-mobile-subtext text-[8.67px] sm:text-[9.17px] font-medium text-white/90 text-center tracking-tight whitespace-nowrap block w-full mt-0.5 select-text"
              style={{
                pointerEvents: 'auto',
                userSelect: 'text',
                WebkitUserSelect: 'text',
                cursor: 'text',
                margin: '2px auto 0',
                whiteSpace: 'nowrap',
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: '1.45',
              }}
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
            >
              (Scroll down, yahan chai, tears, aur approved revisions ka display hai.)
            </p>
          </div>

          <div
            className="work-mobile-deck-container"
            style={{
              pointerEvents: isInteractive ? 'auto' : 'none',
              touchAction: 'pan-y',
            }}
            onTouchStart={handleDeckTouchStart}
            onTouchMove={handleDeckTouchMove}
            onTouchEnd={handleDeckTouchEnd}
            onTouchCancel={handleDeckTouchEnd}
          >
            {[-2, 2, -1, 1, 0].map((offset) => {
              const projectIndex = activeDeckIndex + offset
              if (projectIndex < 0 || projectIndex >= PROJECTS_DATA.length) {
                return null
              }
              const project = PROJECTS_DATA[projectIndex]
              const isCenter = offset === 0
              const isLeftFlank = offset === -1
              const isRightFlank = offset === 1
              const isFarLeft = offset === -2
              const isFarRight = offset === 2
              const isEven = projectIndex % 2 === 0

              // Visual Architecture:
              // Center Card (Active / Index i):
              //   transform: translateX(0) scale(1) translateZ(0)
              //   opacity: 1, z-index: 30
              // Previous Card (Left Flank / Index i - 1):
              //   transform: translateX(-48%) scale(0.82) rotateY(12deg) translateZ(-40px)
              //   opacity: 0.6, z-index: 20
              // Next Card (Right Flank / Index i + 1):
              //   transform: translateX(48%) scale(0.82) rotateY(-12deg) translateZ(-40px)
              //   opacity: 0.6, z-index: 20
              // Far Buffer Cards (Index i - 2, i + 2):
              //   Pre-rendered in DOM, opacity 0, ready to transition immediately

              let cardTransform = ''
              let cardOpacity = isCenter ? 1 : isLeftFlank || isRightFlank ? 0.6 : 0
              let zIndex = isCenter ? 30 : isLeftFlank || isRightFlank ? 20 : 10

              if (isDeckDragging) {
                const p = Math.min(1, Math.max(-1, dragOffset / 150))
                const deckSkewX = Math.max(-3, Math.min(3, -p * 3))
                if (isCenter) {
                  cardTransform = `translateX(${dragOffset}px) scale(${1 - Math.abs(p) * 0.18}) rotateY(${-p * 14}deg) skewX(${deckSkewX.toFixed(2)}deg) translateZ(${-Math.abs(p) * 40}px)`
                  cardOpacity = 1 - Math.abs(p) * 0.35
                } else if (isLeftFlank) {
                  if (dragOffset > 0) {
                    const t = Math.min(1, dragOffset / 140)
                    cardTransform = `translateX(calc(-48% + ${t * 48}%)) scale(${0.82 + t * 0.18}) rotateY(${12 - t * 12}deg) translateZ(${-40 + t * 40}px)`
                    cardOpacity = 0.6 + t * 0.4
                    if (t > 0.5) zIndex = 25
                  } else {
                    const t = Math.min(1, -dragOffset / 140)
                    cardTransform = `translateX(calc(-48% - ${t * 47}%)) scale(${0.82 - t * 0.17}) rotateY(${12 + t * 8}deg) translateZ(${-40 - t * 40}px)`
                    cardOpacity = Math.max(0, 0.6 - t * 0.6)
                  }
                } else if (isRightFlank) {
                  if (dragOffset < 0) {
                    const t = Math.min(1, -dragOffset / 140)
                    cardTransform = `translateX(calc(48% - ${t * 48}%)) scale(${0.82 + t * 0.18}) rotateY(${-12 + t * 12}deg) translateZ(${-40 + t * 40}px)`
                    cardOpacity = 0.6 + t * 0.4
                    if (t > 0.5) zIndex = 25
                  } else {
                    const t = Math.min(1, dragOffset / 140)
                    cardTransform = `translateX(calc(48% + ${t * 47}%)) scale(${0.82 - t * 0.17}) rotateY(${-12 - t * 8}deg) translateZ(${-40 - t * 40}px)`
                    cardOpacity = Math.max(0, 0.6 - t * 0.6)
                  }
                } else if (isFarLeft) {
                  if (dragOffset > 0) {
                    const t = Math.min(1, dragOffset / 140)
                    cardTransform = `translateX(calc(-95% + ${t * 47}%)) scale(${0.65 + t * 0.17}) rotateY(${20 - t * 8}deg) translateZ(${-80 + t * 40}px)`
                    cardOpacity = t * 0.6
                    zIndex = 15
                  } else {
                    cardTransform = 'translateX(-95%) scale(0.65) rotateY(20deg) translateZ(-80px)'
                    cardOpacity = 0
                    zIndex = 10
                  }
                } else if (isFarRight) {
                  if (dragOffset < 0) {
                    const t = Math.min(1, -dragOffset / 140)
                    cardTransform = `translateX(calc(95% - ${t * 47}%)) scale(${0.65 + t * 0.17}) rotateY(${-20 + t * 8}deg) translateZ(${-80 + t * 40}px)`
                    cardOpacity = t * 0.6
                    zIndex = 15
                  } else {
                    cardTransform = 'translateX(95%) scale(0.65) rotateY(-20deg) translateZ(-80px)'
                    cardOpacity = 0
                    zIndex = 10
                  }
                }
              } else {
                if (isCenter) {
                  cardTransform = 'translateX(0) scale(1) translateZ(0)'
                  cardOpacity = 1
                  zIndex = 30
                } else if (isLeftFlank) {
                  cardTransform = 'translateX(-48%) scale(0.92) rotateY(12deg) translateZ(-40px)'
                  cardOpacity = 0.45
                  zIndex = 20
                } else if (isRightFlank) {
                  cardTransform = 'translateX(48%) scale(0.92) rotateY(-12deg) translateZ(-40px)'
                  cardOpacity = 0.45
                  zIndex = 20
                } else if (isFarLeft) {
                  cardTransform = 'translateX(-95%) scale(0.65) rotateY(20deg) translateZ(-80px)'
                  cardOpacity = 0
                  zIndex = 10
                } else if (isFarRight) {
                  cardTransform = 'translateX(95%) scale(0.65) rotateY(-20deg) translateZ(-80px)'
                  cardOpacity = 0
                  zIndex = 10
                }
              }

              const imageParallaxX = isCenter
                ? (isDeckDragging ? -dragOffset * 0.05 : 0)
                : isLeftFlank
                ? 8
                : isRightFlank
                ? -8
                : 0

              const isBehance = isBehanceProject(project)

              if (isBehance) {
                return (
                  <article
                    key={`coverflow-${project.id}`}
                    className={`work-coverflow-card work-more-work-coverflow group rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md p-2.5 sm:p-3 shadow-lg transform-gpu will-change-transform flex flex-col justify-between ${
                      isCenter ? 'is-center' : isLeftFlank || isRightFlank ? 'is-flank' : 'is-buffer'
                    } ${isDeckDragging ? 'is-dragging' : ''} ${isEven ? 'card-type-a' : 'card-type-b'}`}
                    style={{
                      transform: cardTransform,
                      opacity: cardOpacity,
                      zIndex,
                      pointerEvents: (isCenter || isLeftFlank || isRightFlank) && !isDeckDragging ? 'auto' : 'none',
                      touchAction: 'pan-y',
                      cursor: 'pointer',
                    }}
                    onClick={(e) => handleCardClick(offset, project, e)}
                    onPointerDown={(e) => e.stopPropagation()}
                    aria-label="More Work on Behance"
                  >
                    <div
                      className="work-card-media-window work-more-work-media-window has-transform-box flex flex-col items-center justify-center relative overflow-hidden rounded-lg w-full flex-1"
                      style={{
                        overflow: 'hidden',
                      }}
                    >
                      <div className="flex flex-col items-center justify-center gap-1.5 p-2 text-center select-none pointer-events-none w-full h-full">
                        <SocialMegaphoneIcon className="work-more-work-megaphone-icon" />
                        <div className="flex flex-col items-center gap-0.5">
                          <span className="work-more-work-label uppercase tracking-wider text-[12px] sm:text-[13px] leading-tight">
                            MORE WORK
                          </span>
                          <span className="work-more-work-sub text-[8px] sm:text-[9px] uppercase leading-none">
                            BEHANCE ARCHIVE
                          </span>
                        </div>
                      </div>
                      <TransformBoundingBox />
                    </div>

                    {/* Bottom Header Bar (Lower ~25%) */}
                    <div className="work-card-bottom-bar flex items-center justify-between w-full pt-2 pb-1 px-1 gap-1.5 min-h-[38px]">
                      <div className="flex-1 min-w-0 pr-1 min-h-[30px] flex items-center">
                        <h3
                          className="work-card-name font-['Archivo'] font-bold uppercase tracking-tight text-[11.5px] leading-[1.2] text-[#ccff00] line-clamp-2 text-wrap break-words m-0"
                          title="MORE WORK"
                        >
                          MORE WORK
                        </h3>
                      </div>
                      <div className="shrink-0 self-center">
                        <button
                          type="button"
                          className="work-card-arrow-btn shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-none cursor-pointer p-0 transition-transform active:scale-95 shadow-sm bg-black text-[#ccff00]"
                          onClick={(e) => {
                            e.stopPropagation?.()
                            if (isCenter) {
                              window.open('https://www.behance.net/umesh_pawar', '_blank', 'noopener,noreferrer')
                            } else {
                              handleCardClick(offset, project, e)
                            }
                          }}
                          aria-label="Open More Work on Behance"
                        >
                          <span className="text-xs font-bold leading-none select-none" aria-hidden="true">↗</span>
                        </button>
                      </div>
                    </div>
                  </article>
                )
              }

              return (
                <article
                  key={`coverflow-${project.id}`}
                  className={`work-coverflow-card rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md p-2.5 sm:p-3 shadow-lg transform-gpu will-change-transform ${
                    isCenter ? 'is-center' : isLeftFlank || isRightFlank ? 'is-flank' : 'is-buffer'
                  } ${isDeckDragging ? 'is-dragging' : ''} ${isEven ? 'card-type-a' : 'card-type-b'}`}
                  style={{
                    transform: cardTransform,
                    opacity: cardOpacity,
                    zIndex,
                    pointerEvents: (isCenter || isLeftFlank || isRightFlank) && !isDeckDragging ? 'auto' : 'none',
                    touchAction: 'pan-y',
                  }}
                  onClick={(e) => handleCardClick(offset, project, e)}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label={`${project.title}${isCenter ? ' (Active)' : isLeftFlank ? ' (Previous)' : ' (Next)'}`}
                >
                  <div
                    className={`work-card-media-window has-transform-box ${project.thumbnailClass ? 'is-aspect-video' : ''}`}
                    style={{ overflow: 'hidden' }}
                  >
                    {project.thumbnail || project.image ? (
                      checkIsVideo(project.thumbnail || project.image) ? (
                        <video
                          src={cleanAssetUrl(project.thumbnail || project.image)}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload={isWorkActive ? 'metadata' : 'none'}
                          className={`work-card-thumbnail ${project.thumbnailClass || ''}`}
                          style={{
                            transform: `scale(1.08) translateX(${imageParallaxX}%)`,
                            transition: isDeckDragging ? 'none' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                          onLoadedMetadata={(e) => {
                            e.currentTarget.play().catch(() => {})
                          }}
                        />
                      ) : (
                        <img
                          src={cleanAssetUrl(project.thumbnail || project.image)}
                          alt={project.title}
                          className={`work-card-thumbnail ${project.thumbnailClass || ''}`}
                          style={{
                            transform: `scale(1.08) translateX(${imageParallaxX}%)`,
                            transition: isDeckDragging ? 'none' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                          loading={isCenter ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable={false}
                          onError={(e) => {
                            if (project.isBehance || project.id?.includes('behance')) {
                              e.currentTarget.src = '/behance/Behance-Thumbnail.webp'
                            }
                          }}
                        />
                      )
                    ) : (
                      <div className="work-card-empty-media" aria-hidden="true" />
                    )}

                    <TransformBoundingBox />
                  </div>

                  {/* Bottom Header Bar (Lower ~25%) */}
                  <div className="work-card-bottom-bar flex items-center justify-between w-full pt-2 pb-1 px-1 gap-1.5 min-h-[38px]">
                    {/* Full Name Container - 2-line clamp with uniform height */}
                    <div className="flex-1 min-w-0 pr-1 min-h-[30px] flex items-center">
                      <h3
                        className="work-card-name font-['Archivo'] font-bold uppercase tracking-tight text-[11.5px] leading-[1.2] text-[#ccff00] line-clamp-2 text-wrap break-words m-0"
                        title={project.title || project.name}
                      >
                        {project.title || project.name}
                      </h3>
                    </div>

                    {/* Fixed Arrow Button - Stays vertically centered and pinned */}
                    <div className="shrink-0 self-center">
                      <button
                        type="button"
                        className={`work-card-arrow-btn shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-none cursor-pointer p-0 transition-transform hover:scale-110 shadow-sm ${
                          isEven ? 'bg-white text-black' : 'bg-black text-white'
                        }`}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          if (e.cancelable) e.preventDefault()
                          e.stopPropagation()
                          if (hasDraggedCardRef.current) return
                          if (isCenter) {
                            console.log("Opening project:", project.id, "(from mobile center card arrow)")
                            setPreviewProject(project)
                          } else {
                            handleCardClick(offset, project, e)
                          }
                        }}
                        aria-label={`Open preview for ${project.title || project.name}`}
                      >
                        <span className="text-xs sm:text-sm font-bold leading-none select-none" aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Minimal Bottom Bar: Prev Button + Counter & Dots + Swipe Hint + Next Button (Shifted downward for breathing room) */}
          <div
            className="work-mobile-deck-bar mt-3 translate-y-1.5 sm:translate-y-2"
            style={{ pointerEvents: isInteractive ? 'auto' : 'none' }}
          >
            <button
              type="button"
              className="work-deck-btn"
              onClick={handlePrevCard}
              disabled={activeDeckIndex === 0}
              aria-disabled={activeDeckIndex === 0}
              style={{
                opacity: activeDeckIndex === 0 ? 0.35 : 1,
                cursor: activeDeckIndex === 0 ? 'not-allowed' : 'pointer',
                pointerEvents: activeDeckIndex === 0 ? 'none' : 'auto',
              }}
              aria-label="Previous Project"
            >
              ‹
            </button>

            <div className="work-deck-pagination-group">
              <span
                className="work-mobile-counter font-mono green-glass-pill inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#ccff00]/10 backdrop-blur-md border border-[#ccff00]/25 shadow-[0_0_12px_rgba(204,255,0,0.08)]"
                aria-label={`Project ${activeDeckIndex + 1} of ${PROJECTS_DATA.length}`}
              >
                <span className="work-counter-current">
                  {(activeDeckIndex + 1).toString().padStart(2, '0')}
                </span>
                <span className="work-counter-sep"> / </span>
                <span className="work-counter-total">
                  {PROJECTS_DATA.length.toString().padStart(2, '0')}
                </span>
              </span>

              {/* Dynamic 5-Dot Window Track for immediate visual stack progress */}
              <div className="work-deck-dots-track" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((dotIdx) => {
                  const activeStep = Math.min(
                    4,
                    Math.floor((activeDeckIndex / Math.max(1, PROJECTS_DATA.length - 1)) * 4)
                  )
                  return (
                    <span
                      key={dotIdx}
                      className={`work-deck-dot ${dotIdx === activeStep ? 'is-active' : ''}`}
                    />
                  )
                })}
              </div>
            </div>

            <span className="work-deck-hint">SWIPE</span>

            <button
              type="button"
              className="work-deck-btn"
              onClick={handleNextCard}
              disabled={activeDeckIndex === PROJECTS_DATA.length - 1}
              aria-disabled={activeDeckIndex === PROJECTS_DATA.length - 1}
              style={{
                opacity: activeDeckIndex === PROJECTS_DATA.length - 1 ? 0.35 : 1,
                cursor: activeDeckIndex === PROJECTS_DATA.length - 1 ? 'not-allowed' : 'pointer',
                pointerEvents: activeDeckIndex === PROJECTS_DATA.length - 1 ? 'none' : 'auto',
              }}
              aria-label="Next Project"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* Same-Page Cinematic Project Preview Overlay (Strictly guarded to activeSection === 'work') */}
      {isWorkActive && previewProject && (
        <Suspense fallback={null}>
          <ProjectPreview
            key={previewProject.id}
            project={previewProject}
            projects={filteredProjectsForPreview}
            onClose={handleClosePreview}
            onSelectProject={handleSelectProject}
          />
        </Suspense>
      )}
    </>
  )
}


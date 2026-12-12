import { useRef, useState } from 'react';
import { SafeImage } from './SafeImage';

const SWIPE_THRESHOLD = 50;

function ArrowButton({ direction, label, onClick }) {
  return (
    <button
      aria-label={label}
      className={`absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg/90 text-fg shadow-sm backdrop-blur transition-colors hover:text-accent max-[560px]:size-8 ${
        direction === 'prev' ? 'left-3 max-[560px]:left-2' : 'right-3 max-[560px]:right-2'
      }`}
      onClick={onClick}
      type="button"
    >
      <svg aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          d={direction === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function Slide({ isActive, isNear, project, screen }) {
  const isLongform = screen.display === 'longform';

  return (
    <div
      aria-hidden={!isActive}
      aria-roledescription="slide"
      className={`h-full w-full shrink-0 ${isLongform ? 'overflow-y-auto' : ''}`}
      inert={!isActive}
      role="group"
    >
      <SafeImage
        alt={screen.alt}
        className={isLongform ? 'w-full' : 'size-full object-contain'}
        fallbackClassName="size-full"
        fallbackLabel={project.name}
        fetchPriority={isActive ? 'high' : 'auto'}
        loading={isNear ? 'eager' : 'lazy'}
        src={isLongform ? screen.src : screen.displaySrc || screen.src}
      />
    </div>
  );
}

export function ScreenCarousel({ project }) {
  const screens = project.screens;
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);
  const count = screens.length;
  const active = screens[index];
  const hasMany = count > 1;

  const goTo = (next) => setIndex((next + count) % count);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    }
  };

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) {
      return;
    }

    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      goTo(dx < 0 ? index + 1 : index - 1);
    }
  };

  if (!count) {
    return null;
  }

  return (
    <section
      aria-label={`${project.name} screens`}
      aria-roledescription="carousel"
      className="outline-none"
      onKeyDown={hasMany ? handleKeyDown : undefined}
      tabIndex={hasMany ? 0 : undefined}
    >
      <div
        className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface"
        onTouchEnd={hasMany ? handleTouchEnd : undefined}
        onTouchStart={hasMany ? handleTouchStart : undefined}
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {screens.map((screen, screenIndex) => (
            <Slide
              isActive={screenIndex === index}
              isNear={Math.abs(screenIndex - index) <= 1 || (index === 0 && screenIndex === count - 1)}
              key={screen.src}
              project={project}
              screen={screen}
            />
          ))}
        </div>

        {hasMany ? (
          <>
            <ArrowButton direction="prev" label="Previous screen" onClick={() => goTo(index - 1)} />
            <ArrowButton direction="next" label="Next screen" onClick={() => goTo(index + 1)} />
          </>
        ) : null}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-4 text-[0.8rem] text-subtle">
        <p aria-live="polite" className="min-w-0">
          {active.alt}
          {active.display === 'longform' ? (
            <span className="text-subtle/80"> · Scroll inside to see the full page</span>
          ) : null}
        </p>
        {hasMany ? (
          <p className="shrink-0 tabular-nums">
            {index + 1} / {count}
          </p>
        ) : null}
      </div>

      {hasMany ? (
        <ul className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {screens.map((screen, screenIndex) => (
            <li className="shrink-0" key={screen.src}>
              <button
                aria-current={screenIndex === index ? 'true' : undefined}
                aria-label={`Show screen ${screenIndex + 1}: ${screen.alt}`}
                className={`block h-14 w-[5.5rem] overflow-hidden rounded-md border-2 bg-surface transition-opacity ${
                  screenIndex === index
                    ? 'border-accent opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
                onClick={() => goTo(screenIndex)}
                type="button"
              >
                <SafeImage
                  alt=""
                  className="size-full object-cover object-top"
                  fallbackClassName="size-full text-[0.6rem]"
                  fallbackLabel={String(screenIndex + 1)}
                  src={screen.thumbnailSrc || screen.src}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

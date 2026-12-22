'use client';

import { Button } from '@/components/ui/button';
import { SPRING } from '@/lib/motion';
import type { ParkingCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useReducer } from 'react';

const ROWS = ['A', 'B'] as const;
const SPOTS_PER_ROW = 8;
const SPOTS = ROWS.flatMap((row) =>
  Array.from({ length: SPOTS_PER_ROW }, (_, index) => `${row}${index + 1}`)
);
const LOG_SIZE = 3;

type Vehicle = { spot: string; plate: string };
type Movement = { id: number; kind: 'enter' | 'exit' } & Vehicle;
type State = {
  /** Vehículos dentro, por orden de llegada. La disponibilidad se deriva de esta lista. */
  inside: Vehicle[];
  log: Movement[];
  nextPlate: number;
};
type Action = { type: 'enter' | 'exit'; spot?: string };

const plate = (n: number) => `DEMO-${String(n).padStart(2, '0')}`;

const INITIAL_SPOTS = ['A1', 'A2', 'B3', 'A5', 'B6', 'B1', 'A8', 'B7', 'A4'];
const initialState: State = {
  inside: INITIAL_SPOTS.map((spot, index) => ({ spot, plate: plate(index + 1) })),
  log: [{ id: 0, kind: 'enter', spot: 'A4', plate: plate(9) }],
  nextPlate: 10,
};

function reducer(state: State, action: Action): State {
  const record = (kind: Movement['kind'], vehicle: Vehicle) =>
    [{ id: state.log[0].id + 1, kind, ...vehicle }, ...state.log].slice(0, LOG_SIZE);

  if (action.type === 'enter') {
    const taken = new Set(state.inside.map((vehicle) => vehicle.spot));
    const spot = action.spot ?? SPOTS.find((id) => !taken.has(id));
    if (!spot || taken.has(spot)) return state;
    const vehicle = { spot, plate: plate(state.nextPlate) };
    return {
      inside: [...state.inside, vehicle],
      log: record('enter', vehicle),
      nextPlate: (state.nextPlate % 99) + 1,
    };
  }

  const vehicle = action.spot
    ? state.inside.find((item) => item.spot === action.spot)
    : state.inside[0];
  if (!vehicle) return state;
  return {
    ...state,
    inside: state.inside.filter((item) => item !== vehicle),
    log: record('exit', vehicle),
  };
}

function Car({ row }: { row: (typeof ROWS)[number] }) {
  // Cada fila entra y sale por el carril central.
  const lane = row === 'A' ? 64 : -64;
  return (
    <m.span
      initial={{ y: lane, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: lane, opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }}
      transition={SPRING.ui}
      className="absolute inset-x-[16%] inset-y-[12%] block"
    >
      <span
        className={cn(
          'absolute inset-0 rounded-[30%/18%] bg-linear-to-b from-[#e4e4e7] to-[#8f8f98]',
          row === 'B' && 'rotate-180'
        )}
      >
        <span className="absolute inset-x-[14%] top-[24%] h-[17%] rounded-[35%_35%_15%_15%/60%_60%_20%_20%] bg-canvas/85" />
        <span className="absolute inset-x-[18%] bottom-[13%] h-[11%] rounded-[15%_15%_35%_35%/20%_20%_60%_60%] bg-canvas/70" />
      </span>
    </m.span>
  );
}

export default function ParkingBoard({ copy }: { copy: ParkingCopy }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const taken = new Set(state.inside.map((vehicle) => vehicle.spot));
  const free = SPOTS.length - taken.size;

  return (
    <div className="rounded-lg border border-white/8 bg-well p-4 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <p className="text-[0.95rem] text-steel">{copy.title}</p>
          <p className="mt-1 text-heading font-medium tabular-nums">
            {free} {copy.free} {SPOTS.length}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => dispatch({ type: 'enter' })} disabled={free === 0}>
            <span>{free === 0 ? copy.full : copy.enter}</span>
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => dispatch({ type: 'exit' })}
            disabled={taken.size === 0}
          >
            {taken.size === 0 ? copy.empty : copy.exit}
          </Button>
        </div>
      </div>

      <div role="group" aria-label={copy.plan} className="mt-6">
        {ROWS.map((row, rowIndex) => (
          <div key={row}>
            {rowIndex === 1 && (
              <div aria-hidden="true" className="flex h-12 items-center sm:h-16">
                <span className="h-px w-full bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.28)_0_14px,transparent_14px_28px)]" />
              </div>
            )}
            <div className="grid aspect-[8/1.75] grid-cols-8">
              {SPOTS.filter((spot) => spot.startsWith(row)).map((spot) => {
                const occupied = taken.has(spot);
                return (
                  <button
                    key={spot}
                    type="button"
                    aria-label={`${copy.spot} ${spot}, ${occupied ? copy.statusTaken : copy.statusFree}. ${occupied ? copy.exit : copy.enter}`}
                    onClick={() => dispatch({ type: occupied ? 'exit' : 'enter', spot })}
                    className={cn(
                      'relative h-full border-x border-white/14 transition-colors duration-300 -ml-px first:ml-0 hover:bg-white/5 focus-visible:z-10 focus-visible:outline-offset-0',
                      row === 'A' ? 'border-t' : 'border-b'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 text-center text-xs text-mist sm:text-sm',
                        row === 'A' ? 'bottom-1.5' : 'top-1.5',
                        occupied && 'opacity-0'
                      )}
                    >
                      {spot}
                    </span>
                    <AnimatePresence initial={false}>
                      {occupied && <Car key={spot} row={row} />}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-x-8 gap-y-3 border-t border-white/8 pt-4 sm:grid-cols-[1fr_1.2fr]">
        <p className="text-[0.95rem] text-steel">{copy.hint}</p>
        <div>
          <p className="sr-only">{copy.log}</p>
          <ul aria-live="polite" className="h-[5.25rem] overflow-hidden text-[0.95rem]">
            <AnimatePresence initial={false} mode="popLayout">
              {state.log.map((movement, index) => (
                <m.li
                  key={movement.id}
                  layout="position"
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: index === 0 ? 1 : 0.55, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={SPRING.ui}
                  className="flex h-7 items-center justify-between gap-4 tabular-nums"
                >
                  <span>{movement.plate}</span>
                  <span className="text-steel">
                    {movement.kind === 'enter' ? copy.entered : copy.left} {movement.spot}
                  </span>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </div>
  );
}

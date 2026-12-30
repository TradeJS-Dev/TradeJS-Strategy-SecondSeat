import { defineStrategyPlugin } from "@tradejs/core/config";
import { pooledRisk } from "@tradejs/strategy-pooled-risk";

export const STRATEGY_NAME = "SecondSeat";

// Keep the same child identities, gates, reservations and priority as PooledRisk.
// A host can register one of the two names for this allocation policy.
export const secondSeat: typeof pooledRisk = {
  ...pooledRisk,
  manifest: { ...pooledRisk.manifest, name: STRATEGY_NAME },
  defaults: { ...pooledRisk.defaults },
  execution: { ...pooledRisk.execution },
};

// An explicit comparison import keeps the one-slot control out of the plugin.
export const oneSeatControl: typeof pooledRisk = {
  ...secondSeat,
  manifest: { ...secondSeat.manifest, name: "SecondSeatControl" },
  defaults: { ...secondSeat.defaults },
  execution: { ...secondSeat.execution, maxPositions: 1 },
};

export const strategyEntries = [secondSeat];
export default defineStrategyPlugin({ strategyEntries });

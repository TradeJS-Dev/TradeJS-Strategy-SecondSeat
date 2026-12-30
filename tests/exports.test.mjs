import assert from "node:assert/strict";
import test from "node:test";
import { pooledRisk } from "@tradejs/strategy-pooled-risk";
import plugin, {
  STRATEGY_NAME,
  secondSeat,
  oneSeatControl,
  strategyEntries,
} from "../dist/index.js";

test("exports the TradeJS strategy plugin contract", () => {
  assert.equal(strategyEntries.length, 1);
  assert.equal(strategyEntries[0].manifest.name, STRATEGY_NAME);
  assert.deepEqual(
    strategyEntries[0].parseConfig({}),
    strategyEntries[0].defaults,
  );
  assert.throws(
    () => strategyEntries[0].parseConfig({ TEMPLATE_QYT: 1 }),
    /PooledRisk\.TEMPLATE_QYT is not allowed/,
  );
  assert.deepEqual(plugin.strategyEntries, strategyEntries);
});

test("keeps two shared slots and the published PooledRisk trading rules", () => {
  assert.equal(STRATEGY_NAME, "SecondSeat");
  assert.equal(secondSeat.execution.maxPositions, 2);
  assert.equal(secondSeat.resolveChildren, pooledRisk.resolveChildren);
  assert.equal(secondSeat.selectEntries, pooledRisk.selectEntries);
  assert.equal(secondSeat.parseConfig, pooledRisk.parseConfig);
  assert.notEqual(secondSeat.defaults, pooledRisk.defaults);
  assert.notEqual(secondSeat.execution, pooledRisk.execution);
});

test("exposes the one-slot control without registering it for trading", () => {
  assert.equal(oneSeatControl.manifest.name, "SecondSeatControl");
  assert.equal(oneSeatControl.execution.maxPositions, 1);
  assert.equal(secondSeat.execution.maxPositions, 2);
  assert.equal(oneSeatControl.resolveChildren, secondSeat.resolveChildren);
  assert.deepEqual(strategyEntries, [secondSeat]);
  assert.notEqual(oneSeatControl.execution, secondSeat.execution);
});

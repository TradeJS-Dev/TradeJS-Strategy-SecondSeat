# SecondSeat

SecondSeat gives CupAndHandle and HeadAndShoulders two shared position slots
on Bybit USDT perpetuals. It reuses the trading rules, gates, entry priority,
and host-managed reservations from the published
`@tradejs/strategy-pooled-risk@0.1.1`. Either pattern can occupy both slots
on different contracts.

> **[Trading risks](https://docs.tradejs.dev/introduction/trading-risks)**
>
> Strategy signals and settings do not constitute investment advice.
> Backtests simulate trades on historical data and cannot guarantee future returns.
> You can lose your entire trading capital. Leverage magnifies losses.
> Software errors and connection or exchange failures can disrupt automated orders.
> You are responsible for your settings, risk limits and trading decisions.

The PooledRisk peer is pinned to `0.1.1` to preserve this two-slot policy.
Updating it to a release with a different capacity changes SecondSeat's
behavior and requires a separate review.

Each entry requests 1 USDT of risk by default. Two positions can request
2 USDT in total; fees, slippage and gaps can increase realized losses.
The consuming Project owns exact package versions, account selection and
runtime configuration. Adding this package does not start trading.

## Build from source

Use Node.js 24 and Yarn 4:

```bash
yarn install --immutable
yarn checks
yarn pack -o second-seat.tgz
```

Install the archive in the consuming Project and register its default plugin
through the Project's TradeJS configuration. The package exports
`strategyEntries` containing only `SecondSeat`.

## Research control

The named export `oneSeatControl` uses the same child strategies and trading
rules with one shared slot. It is not included in `strategyEntries` and must
be imported explicitly for a comparison.

The [saved historical report](launch-reports/second-seat-two-20261226.json)
and [chart](launch-reports/second-seat-two-20261226.png) compare two shared
slots with one at 10 USDT requested risk per entry. The two-slot policy has
twice the available risk. Chart drawdown uses closed trades. These simulated
results do not guarantee future returns.

## Development and releases

All TradeJS runtime dependencies are peers supplied by the consuming Project;
matching development dependencies support local checks. CI and release
workflows use `TradeJS-Workflows@v1`. Publication requires the repository's
npm credentials and trusted-publisher configuration.

License: [BUSL-1.1](LICENSE).

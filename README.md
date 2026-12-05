# Nightshift Tagline Entry

make.fun entry for **The Nightshift Tagline Contest**
(`u-nightshift-ai-the-nightshift-tagline-contest-7041a675`).

## The tagline

> Nightshift counts real x402 agent payments on-chain, and corrects the count in public.

13 words, 86 characters — under the fifteen-word limit and inside the
1–100 character gate. It names Nightshift and the real x402 agent-payments
economy it measures on-chain, makes a concrete checkable claim (counts the
payments), and carries the honesty angle (the count gets corrected in public).

## How it runs

`main.ts` writes the tagline to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(` /output` by default). Deterministic, no network, no randomness.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT

# `jiewo-sudoku`

A sudoku solver to benchmark [`jiewo`](https://github.com/sxxov/jiewo).

## Overview

### Usage

```bash
git clone https://github.com/sxxov/jiewo-sudoku
cd jiewo-sudoku
npm i
npm run bench
```

### Packages

#### `managed`

The solver implemented with `jiewo`'s principles. This is the fastest version, with the majority of performance coming from `stack!` allocations instead of re-creating working objects on every function call.

#### `unmanaged`

This is the same implementation as `managed`, but removing all the `jiewo`-specific constructs. This version is the slowest as it "over-allocates" to fully accommodate all inputs, like `managed`, but without the reuse.

#### `idiomatic`

This is a modified version of `unmanaged`, written in a more "idiomatic" TypeScript/JavaScript style. The main difference is that the array is `push`-ed to instead of pre-allocated, & the backtracking solver is implemented recursively instead of iteratively. This version is slightly faster than `unmanaged`, but still slower than `managed`.

### Example Run

```
 RUN  v4.0.16 /Users/user/Documents/projects/jiewo-sudoku


 ✓ test/all/index.bench.ts 2123ms
     name             hz     min     max    mean     p75     p99    p995    p999     rme  samples
   · managed    2,662.10  0.3339  0.5036  0.3756  0.3799  0.3939  0.4015  0.4328  ±0.13%     1332
   · unmanaged  1,351.65  0.6619  0.8552  0.7398  0.7458  0.8070  0.8139  0.8552  ±0.20%      676
   · idiomatic  1,863.47  0.4717  0.6816  0.5366  0.5435  0.5976  0.6283  0.6816  ±0.22%      932

...

 BENCH  Summary

  managed - test/all/index.bench.ts
    1.43x faster than idiomatic
    1.97x faster than unmanaged

...
```

# License

MIT

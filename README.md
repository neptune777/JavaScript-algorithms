# JavaScript algorithms

## Run dfmetsa.js and its tests

Open a terminal in this project folder:

```text
C:\Users\Matti\Documents_\JavaScript\JavaScript algorithms
```

Install the project dependencies before running the tests for the first time:

```bash
npm install
```

### Run the example algorithm

Run this command in either PowerShell or Git Bash:

```bash
node dfmetsa.js
```

The example at the bottom of `dfmetsa.js` runs the algorithm and prints the traversal edges (`forest`) and the discovery numbers (`jnum`). Modify the example graph, vertex list, or starting vertex in that file to try different inputs. Existing code comments explain the adjacency function.

### Run the tests once

Run only the tests in `dfmetsa.test.js`:

```bash
npm test -- --run dfmetsa.test.js
```

Run all test files once:

```bash
npm test -- --run
```

Vitest prints the number of passed and failed tests, then exits. A failed assertion shows the expected and actual values.

### Run tests while editing

```bash
npm test
```

In an interactive terminal, Vitest watches for changes and reruns the tests. Press `q` to quit, or `Ctrl+C` to stop it.

The test imports `dfmetsa.js`, so the example calls and console output at the bottom of that module also execute during testing. Those messages are separate from Vitest's pass/fail results.

## Run warshall.js

Warshall's algorithm constructs the transitive closure of a directed graph: it finds which vertices can be reached from other vertices by following one or more edges.

From this project folder, run:

```bash
node warshall.js
```

This works in both PowerShell and Git Bash. Node.js is required; this example does not need any npm packages.

The example graph is defined at the bottom of `warshall.js`:

- `V` contains the vertices, currently the numbers 1 through 6.
- `E` contains the directed edges. For example, `[1, 6]` represents an edge from vertex 1 to vertex 6.

Change these example values to use a different graph. The script calls `warshall(V, E)` and prints the resulting edges, one per line, using `logEdges(w)`.

The output includes the original edges and additional reachability edges. For example, the path `1 -> 6 -> 2 -> 3` means `[1, 3]` is included. Self-edges such as `[1, 1]` appear when a cycle allows a vertex to reach itself; this implementation does not automatically add self-edges for every vertex.

There is currently no automated test file for `warshall.js`. The existing Vitest test checks `dfmetsa.js`; running `npm test` does not verify Warshall's algorithm.

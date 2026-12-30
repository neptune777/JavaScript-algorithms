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

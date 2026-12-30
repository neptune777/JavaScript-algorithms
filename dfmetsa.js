// A depth first algorithm that returns a directed tree based on the depth first traversal
// This is the adjacency function - fix it to fit to your graph
const A = (u) => {
    const neighbors = {
        a: ['f'],
        b: ['c'],
        c: ['b'],
        d: ['e', 'a'],
        e: ['d'],
        f: ['d', 'e', 'c', 'b']
    };
    return neighbors[u] ?? [];
};
const V = ['a', 'b', 'c', 'd', 'e', 'f']

const dfForest = (V, A, startingVertice) => {
    if (!startingVertice || startingVertice.length === 0) {
        console.log('startingVertice missing. Try again.')
        const nullified = null
        return { nullified, nullified };
    }
    if (typeof startingVertice !== "string") {
        console.log('startingVertice must be type of string. Try again.')
        const nullified = null
        return { nullified, nullified };
    }
    const first = V.length > 0 ? V[0] : undefined
    if (!first) {
        console.log('The graph must have at least one vertice. Try again.')
        const nullified = null
        return { nullified, nullified };
    }
    let checkedV
    if (first !== startingVertice) {
        let indexOfMatchingVertice = V.findIndex((element, key) => element === startingVertice)
        const reordered = [...V]
            ;[reordered[0], reordered[indexOfMatchingVertice]] = [reordered[indexOfMatchingVertice], reordered[0]]
        checkedV = reordered
    } else {
        checkedV = V
    }
    const forest = [];
    const jnum = Object.create(null);
    let i = 1;

    for (const u of checkedV) {
        jnum[u] = 0;
    }

    function dfTraversal(u) {
        jnum[u] = i;
        i++;

        for (const r of A(u)) {
            if (jnum[r] === 0) {
                forest.push([u, r]);
                dfTraversal(r);
            }
        }
    }

    for (const u of checkedV) {
        if (jnum[u] === 0) {
            dfTraversal(u);
        }
    }

    return { forest, jnum };
}

const { forest, jnum } = dfForest(V, A, 'f')
console.log(forest);
console.log({ ...jnum });
module.exports = { dfForest }

const analyzeGraph = (walletAddress, transactions, flaggedWallets) => {
    const graph = {};

    // 1 Build adjacency list
    transactions.forEach(tx => {
        const from = tx.wallet_address.toLowerCase();
        const to = tx.to_address.toLowerCase();

        if (!graph[from]) graph[from] = [];
        if (!graph[from].includes(to)) graph[from].push(to);
    });

    // 2 BFS Traversal depth=6
    const root = walletAddress.toLowerCase();
    let queue = [{ node: root, depth: 0 }];
    let visited = new Set([root]);

    let suspiciousNodes = [];
    const flaggedSet = new Set(flaggedWallets.map(f => f.address.toLowerCase()));

    const nodes = [{ id: root, type: "wallet" }];
    const edges = [];

    while (queue.length > 0) {
        const { node, depth } = queue.shift();

        if (depth >= 6) continue; // Limit up to 6 hops

        const neighbors = graph[node] || [];
        for (let neighbor of neighbors) {
            edges.push({ source: node, target: neighbor });

            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                nodes.push({ id: neighbor, type: "wallet" });

                if (flaggedSet.has(neighbor)) {
                    suspiciousNodes.push(neighbor);
                }

                queue.push({ node: neighbor, depth: depth + 1 });
            }
        }
    }

    const riskScore = suspiciousNodes.length > 0 ? 100 : (Object.keys(graph).length > 20 ? 30 : 0);

    return {
        nodes,
        edges,
        suspiciousNodes,
        riskScore
    };
};

module.exports = { analyzeGraph };

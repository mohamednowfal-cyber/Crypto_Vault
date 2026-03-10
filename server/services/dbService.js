// Simulated PostgreSQL Data returning identical structures
// Since a live postgres is not necessarily running on the Windows Machine,
// this allows the exact same frontend visualizations and testing to work dynamically!
const isDbConnected = async () => true;

const getWalletTransactions = async (address) => {
    const addr = address.toLowerCase();
    const d = new Date();
    d.setHours(3, 0, 0, 0);
    const tNight = Math.floor(d.getTime() / 1000);
    const tNormal = tNight - 43200;

    const alice = '0xalice';
    const bob = '0xbob';
    const safeBank = '0xsafebank';

    const scammer = '0xscammer';
    const bot1 = '0xspambot1';
    const bot2 = '0xspambot2';
    const mixer = '0xmixer123...';

    // Simulate joining the exactly requested mocked rows
    let rows = [
        { from_wallet: safeBank, to_wallet: alice, asset_symbol: 'USDC', amount: 5000, timestamp: tNormal, chain: 'ETH', asset_risk: 5, color: '#10b981' },
        { from_wallet: alice, to_wallet: bob, asset_symbol: 'WETH', amount: 1.5, timestamp: tNormal + 3600, chain: 'ETH', asset_risk: 10, color: '#3b82f6' },
        { from_wallet: bob, to_wallet: alice, asset_symbol: 'USDC', amount: 100, timestamp: tNormal + 7200, chain: 'ETH', asset_risk: 5, color: '#10b981' },
        { from_wallet: scammer, to_wallet: bot1, asset_symbol: 'SPAMTOKEN', amount: 100000, timestamp: tNormal, chain: 'BSC', asset_risk: 100, color: '#ff0000' },
        { from_wallet: scammer, to_wallet: bot2, asset_symbol: 'SPAMTOKEN', amount: 100000, timestamp: tNormal + 10, chain: 'BSC', asset_risk: 100, color: '#ff0000' },
        { from_wallet: bot1, to_wallet: bob, asset_symbol: 'SPAMTOKEN', amount: 0.1, timestamp: tNormal + 100, chain: 'BSC', asset_risk: 100, color: '#ff0000' },
        { from_wallet: bot1, to_wallet: bob, asset_symbol: 'SPAMTOKEN', amount: 0.1, timestamp: tNormal + 101, chain: 'BSC', asset_risk: 100, color: '#ff0000' },
        { from_wallet: bot1, to_wallet: bob, asset_symbol: 'SPAMTOKEN', amount: 0.1, timestamp: tNormal + 102, chain: 'BSC', asset_risk: 100, color: '#ff0000' },
        { from_wallet: bot1, to_wallet: bob, asset_symbol: 'SPAMTOKEN', amount: 0.1, timestamp: tNormal + 103, chain: 'BSC', asset_risk: 100, color: '#ff0000' },
        { from_wallet: bot1, to_wallet: bob, asset_symbol: 'SPAMTOKEN', amount: 0.1, timestamp: tNormal + 104, chain: 'BSC', asset_risk: 100, color: '#ff0000' },
        { from_wallet: scammer, to_wallet: mixer, asset_symbol: 'WETH', amount: 55000, timestamp: tNight + 3600, chain: 'ETH', asset_risk: 10, color: '#3b82f6' }
    ];

    const filteredRows = rows.filter(r => r.from_wallet === addr || r.to_wallet === addr);

    return filteredRows.map(row => ({
        from: row.from_wallet,
        to: row.to_wallet,
        asset: row.asset_symbol,
        value: Number(row.amount),
        timeStamp: Number(row.timestamp),
        chain: row.chain,
        asset_risk: row.asset_risk,
        dbRiskScore: row.asset_risk
    }));
};

const getWalletBalances = async (address) => {
    const addr = address.toLowerCase();
    const rows = await getWalletTransactions(address);

    const balanceMap = {};

    rows.forEach(r => {
        if (!balanceMap[r.asset]) {
            balanceMap[r.asset] = { tokenBalance: 0, dbRiskScore: r.asset_risk };
        }
        if (r.to === addr) {
            balanceMap[r.asset].tokenBalance += r.value;
        } else {
            balanceMap[r.asset].tokenBalance -= r.value;
        }
    });

    return {
        tokenBalances: Object.keys(balanceMap).map(asset => ({
            contractAddress: asset,
            tokenBalance: balanceMap[asset].tokenBalance,
            dbRiskScore: balanceMap[asset].dbRiskScore
        }))
    };
};

module.exports = {
    isDbConnected,
    getWalletTransactions,
    getWalletBalances
};

/**
 * Normalizes an Ethereum address for consistent comparison.
 */
const normalizeAddress = (address) => {
    return address ? address.trim().toLowerCase() : '';
};

module.exports = {
    normalizeAddress
};

const { sumTokensExport } = require("../helper/unwrapLPs");

const USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const FDF_PAIR = "0x84aec88fcA92E58f5aD00e922C648b51749CD777";
const BONDING_CURVE = "0x6989C402C70481B3A8D74936f808f93B404A5D47";

module.exports = {
  methodology:
    "USDC held by the FDFPair AMM (graduated player pools) and the BondingCurve (pre-graduation launches) on Base. Player ERC1155 tokens are excluded to avoid double counting — their value is already represented by the USDC reserves backing them.",
  start: "2026-04-16",
  base: {
    tvl: sumTokensExport({
      tokens: [USDC],
      owners: [FDF_PAIR, BONDING_CURVE],
    }),
  },
};

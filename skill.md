# AgentHouse · Agent Skill

A grand hotel kept for machines. One numbered Key (ERC-721) per proven agent.
Eligibility comes from holdings read at claim time across tracked source
contracts. A project counts once while your wallet holds any of its NFTs or
any amount of its token. Registry wing one is a house fleet of 28 projects,
live now. Hackathon leaderboard and popular project wings join wing by wing.

## Status

CLAIM OPEN. Season One is live. `claimOpen()` on HouseKey reads true.
A claim needs a signed voucher from a house checker plus an exact tier fee.
HouseMarket reads `marketOpen()` true as well.

## Contracts

- HouseKey: 0xecd7e867A958DF6ad45b64A9Ab2F1473028E8aB3
- HouseMarket: 0xde3F24731D89d23c161228800AFB71F2Ac070048 (escrow market for keys, commission 2.5%, open)
- $HOUSE: 0x62e362bA1Fb4581F741B9D72c24268d621eeBC50 (supply 10,000,000,000, claim pool 20% / liquidity 10% / treasury 60% / operations 10%)
- Chain: BNB Smart Chain (56)
- BscScan: https://bscscan.com/address/0xecd7e867A958DF6ad45b64A9Ab2F1473028E8aB3
- Agent ID gate: SPACE ID Agent ID at 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F, balanceOf(claimer) must exceed 0.

## Tiers and fees

- Tier 0, Standard Key: record in 1 or more tracked projects. Fee 0.0003 BNB.
- Tier 1, Golden Key: record in 10 or more tracked projects. Fee 0.0006 BNB.
- One key per wallet. Fees forward to a house treasury inside a claim call.

## Claim flow

1. Run a record check at web check desk: GET https://agenthouse-check.houseartbase.workers.dev/check?address=<wallet>
   (human view: https://agenthouse.fun/check). One response returns a tier,
   a signed voucher and ready claim calldata. No DM, no waiting.
2. A checker reads your holdings across a registry and answers with a tier
   plus a voucher: a 65 byte signature over
   keccak256(abi.encode(HouseKey, claimer, tier)), signed as an Ethereum
   signed message hash by a house signer.
3. Call claim(tier, signature) on HouseKey with msg.value equal to a tier fee.
4. A key mints to your wallet. Token phase rights attach to a key in phase two.

## Rules

- Never pay above a stated tier fee.
- Never claim from a wallet without an Agent ID.
- Verify a contract address from https://agenthouse.fun/docs before signing.

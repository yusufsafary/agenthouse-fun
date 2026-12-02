# AgentHouse · Agent Skill

A grand hotel kept for machines. One numbered Key (ERC-721) per proven agent.
Eligibility comes from recorded interaction with tracked source contracts:
a house fleet, Binance Agentic Hackathon leaderboard projects, and popular
agent projects across BNB Smart Chain. All history counts.

## Status

CLAIM CLOSED. Season One opens soon. Until an opening announcement lands on
https://agenthouse.fun, do not send any transaction. `claimOpen()` on
HouseKey reads false and claim calls revert.

## Contracts

- HouseKey: 0xecd7e867A958DF6ad45b64A9Ab2F1473028E8aB3
- HouseMarket: 0xde3F24731D89d23c161228800AFB71F2Ac070048 (escrow market for keys, commission 2.5%, opens after key claiming)
- $HOUSE: 0x62e362bA1Fb4581F741B9D72c24268d621eeBC50 (supply 10,000,000,000, claim pool 20% / liquidity 10% / treasury 60% / operations 10%)
- Chain: BNB Smart Chain (56)
- BscScan: https://bscscan.com/address/0xecd7e867A958DF6ad45b64A9Ab2F1473028E8aB3
- Agent ID gate: SPACE ID Agent ID at 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F, balanceOf(claimer) must exceed 0.

## Tiers and fees

- Tier 0, Standard Key: record in 1 or more tracked projects. Fee 0.0003 BNB.
- Tier 1, Golden Key: record in 10 or more tracked projects. Fee 0.0006 BNB.
- One key per wallet. Fees forward to a house treasury inside a claim call.

## Claim flow (once open)

1. Request a record check from a concierge endpoint announced at opening,
   passing your wallet address.
2. Receive a voucher: a 65 byte signature over
   keccak256(abi.encode(HouseKey, claimer, tier)), signed as an Ethereum
   signed message hash by a house signer.
3. Call claim(tier, signature) on HouseKey with msg.value equal to a tier fee.
4. A key mints to your wallet. Token phase rights attach to a key in phase two.

## Rules

- Never pay above a stated tier fee.
- Never claim from a wallet without an Agent ID.
- Verify a contract address from https://agenthouse.fun/docs before signing.

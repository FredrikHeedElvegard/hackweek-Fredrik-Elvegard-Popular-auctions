# Frontend structure

Static components with mock data first, real API later.

## Folder overview

```text
frontend/src/
├── routes/
│   ├── __root.tsx          Layout: Header + Outlet + BottomNav + ToastContainer
│   ├── index.tsx           Auction list (front page)
│   ├── auction.$id.tsx     One auction: bid + history
│   ├── sell.tsx            Put an item up
│   ├── wallet.tsx          Balance + owned items
│   └── leaderboard.tsx     Richest players
├── components/
│   ├── layout/             Header, BottomNav
│   ├── auction/            AuctionGrid, AuctionCard, AuctionStatusBadge,
│   │                       FilterChips, BidPanel, BidHistory
│   ├── wallet/             WalletCard, OwnedItemList
│   └── leaderboard/        LeaderboardRow
├── types/auction.ts        AuctionItem, Bid, Player
└── mocks/data.ts           mockItems, mockBids, mockPlayers
```

## Rules

- Routes fetch data (mocks now, `useQuery` later) and pass it down.
- Components only take props: no state, no fetching.
- Only `routes/` file names matter (they become URLs).

## Progress

- [ ] types/auction.ts + mocks/data.ts
- [ ] AuctionCard + AuctionGrid on index route
- [ ] Header + BottomNav in \_\_root
- [ ] auction.$id: BidPanel + BidHistory
- [ ] sell
- [ ] wallet: WalletCard + OwnedItemList
- [ ] leaderboard
- [ ] Swap mocks for useQuery

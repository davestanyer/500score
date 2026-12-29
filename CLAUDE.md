# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Build & Development:**
- `pnpm dev` - Start development server (Vite)
- `pnpm build` - Build for production 
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint
- `pnpm typecheck` - Check types
- `pnpm test` - Run the tests (Vitest)

## Architecture Overview

This is a React + TypeScript card game scoring application for the "500" card game, built with Vite and styled with Tailwind CSS. The application follows a mobile-first design approach, optimized for iPhone and mobile usage.

**Core Game Logic:**
- Game state, undo/redo and saving live in the `src/hooks/useGame.ts` hook
- Saved and imported games are validated in `src/utils/gameData.ts`
- Scoring calculations are centralized in `src/utils/scoring.ts`
- Game types defined in `src/types/game.ts` (Team, Bid, Round interfaces)
- Scoring constants in `src/constants/scoring.ts`

**Game Flow:**
1. Player setup (two teams of 2 or 3 players)
2. Round-based bidding and scoring
3. Game ends when a team makes its own bid and has 500 points or more, or goes to -500. Points earned while the other team bids never win the game
4. State persists in localStorage with schema versioning

**Key Components:**
- `PlayerSetup` - Initial team configuration
- `BidForm` - Bid form shared by new rounds and `EditRoundModal`
- `Scoreboard` - Current scores display
- `RoundHistory` - Past rounds with edit and delete
- `ScoringReference` - Scoring chart and rules
- `ui/` - Shared Button, OptionButton, Card, Modal, ScoreChip and SuitIcon

**Scoring System:**
- Different card suits have different base scores (Spades: 40, Clubs: 60, etc.)
- Level multipliers add 100 points per level above 6
- Special bids: Misere (250), Open Misere (500)
- Opposition gets 10 points per trick not won by bidding team

**State Management:**
- Only teams and rounds are stored. Scores and the winner are always derived from the rounds; never store them
- Saves use schema 3.0. `parseGame` must keep reading 2.0 saves
- Game resets clear localStorage and reinitialize state

## Visual Style

Neo-brutalist card table. Keep new UI to these rules:
- Colours come from the tokens in `tailwind.config.js`. `table`, `paper`, `sunk`, `ink`, `muted` and `suit` change with the theme through the variables in `src/index.css`, so `dark:` classes are not needed
- `gold`, `coral`, `sky`, `mint` and `danger` are the same in both themes and always carry `text-coal`
- Each team keeps its colour everywhere, from `src/constants/teamColors.ts`
- `border-3` borders, square corners, `shadow-hard` shadows with no blur, no gradients
- Selected options are `bg-ink text-paper`. Gold is for the main action
- `display` (wide) is for headings and `score` (narrow) is for numbers. Both use Archivo
- Draw suits with `SuitIcon`, never emoji

## Mobile-First Design Principles

**Responsive Layout Strategy:**
- Primary focus on iPhone and mobile device optimization
- Use `grid-cols-2` for mobile suit selection (efficient screen space usage)
- Responsive spacing: smaller padding/margins on mobile (`p-3 sm:p-6`)
- Compact button sizes: `px-2 py-2` on mobile, `px-4 py-4` on desktop
- Progressive enhancement for larger screens

**Mobile UI Guidelines:**
- Minimize vertical spacing to maximize content visibility
- Use responsive text sizes: `text-lg sm:text-xl` pattern
- Hide secondary text on mobile: `hidden sm:block` for subtitle content
- Compact header with icon-only buttons on mobile, full text on desktop
- Touch-friendly button targets with appropriate sizing

**Breakpoint Usage:**
- `sm:` (640px+) - Tablet and small desktop optimizations
- `md:` (768px+) - Desktop layout improvements
- `lg:` and above - Large screen enhancements
- Always design mobile-first, then enhance for larger screens
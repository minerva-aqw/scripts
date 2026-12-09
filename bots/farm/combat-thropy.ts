/// name: Combat Trophy farm
/// desc: Bludrut Brawl — walk to the captain room, clear it, claim the trophy, leave and re-enter.

// The route, the door crossing and the victory claim live in `lib/brawl.ts`:
// Bludrut Brawl is a PvP instance with its own doors and spawn numbering, and
// the DragonBlade bot needs the same rounds.
const WANT = 500;

if (brawlHeld() >= WANT) {
  // Already at the target.
} else {
  brawlTrophies(WANT);
}

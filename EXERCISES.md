# Final exercise

Two exercises. Do them in order: the first one is the most important.
Everything you need, you have seen today. The solution is in the branch `final`.

## 1. A favorites page

**Goal:** a page `/favorites` that shows only your favorite games.

1. Generate a component `games/favorites`, and move the block `favorites.component.scss` from `src/styles.scss` to its `.scss` file.
2. Add a lazy route `favorites` in `app.routes.ts`, like the detail page.
3. In the component, load the games with `GameService.loadGames()`, and make a `computed` with only the games whose id is in the favorites of `GameService`.
4. Show them with `GameCardComponent`. Clicking the star removes the game from the favorites.
5. Show "No favorites yet." when there are none.
6. In the header, turn the counter `★ 2` into a link to `/favorites` (keep the class `app-header__favorites`).

Markup:

```html
<h2>Favorites</h2>

<ul class="game-list">
  <li><!-- a game card --></li>
  <li class="empty-state">No favorites yet.</li>
</ul>
```

Hint: look at the game list (steps 02 to 04) and the detail route (step 05).

## 2. Filter by clicking a tag

**Goal:** click a tag on a card, and the list shows only the games of that category.

1. In `GameCardComponent`, add an output `categorySelect` that sends the category that was clicked. Make each tag a button:

   ```html
   <li><button type="button" class="tag">strategy</button></li>
   ```

2. In `GameListComponent`, keep the selected category in a signal (`string | null`), set it when a card sends `categorySelect`, and filter on it in `filteredGames`.
3. Show the selected category after the result count, with a click to clear it:

   ```html
   <button type="button" class="tag tag--selected">strategy ×</button>
   ```

Hint: `favoriteToggle` from step 03 is an output without a value. This one sends a string; the parent receives it as `$event`.

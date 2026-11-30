# Board Game Picker

*Never bored again.*

The course app for the Angular introduction. You build it step by step: every step is a branch.

## What you need

- [Node.js](https://nodejs.org/) 22.22.3 or newer, 24.15.0 or newer, or 26+ (what Angular 22 supports; 24 LTS is a safe choice)
- git
- an editor, for example VS Code with the Angular Language Service extension

## Getting started

```bash
git clone https://github.com/Senne91/board-game-picker.git   # download the repo, including all step branches
cd board-game-picker
npm install                                                  # install the dependencies from package.json
npm start                                                    # runs "ng serve": dev server with live reload
```

Open <http://localhost:4200>.

## How the steps work

A step with an exercise has two branches:

- `step-NN-<topic>`: the code after the demo. This is where you start the exercise.
- `step-NN-<topic>-solution`: the same code with the exercise solved. The next demo starts from here.

A step without an exercise only has the first branch, and the next demo starts from there.

```bash
git stash -u                               # put your own changes aside (-u: also new files)
git switch step-01-components              # check out the start code of the exercise
git switch step-01-components-solution     # or: jump to the solution
```

- Want your own code back? `git stash pop` restores it.
- `git switch` refuses to run when you have changes it would overwrite. That's why you stash first.
- `git branch -a` lists all branches.

## Steps

| Branch | What you build |
|---|---|
| `step-00-start` | The app runs: model, seed data, fake backend and styling are ready |
| `step-01-components` | A game card component and a list of games |
| `step-02-signals` | Search and filters with signals |
| `step-03-output` | A favorite button that talks to its parent |
| `step-04-service` | A service that loads the games over HTTP |
| `step-05-routing` | A detail page per game |
| `step-06-guard` | A protected admin page |
| `step-07-forms` | A form to add a game, with validation |
| `step-08-final` | The final exercise: see `EXERCISES.md` in that branch |
| `final` | Everything, including the solution of the final exercise |

Steps with an exercise also have a `-solution` branch; `git branch -a` shows which ones.

## Styling

The app uses SCSS. `src/styles.scss` has two parts:

- **Global styles** (active): colours and spacing as CSS variables, base styles, buttons, form fields, badges and tags.
- **Component styles** (commented out): one block per component you build during the course. When you create a component, move its block into the component's `.scss` file and remove the comment markers.

## The fake backend

There is no real server. `src/app/core/fake-backend-interceptor.ts` intercepts every request to `/api/games` and answers it from an in-memory list.

- Supported: `GET /api/games`, `GET /api/games/:id`, `POST /api/games`, `PUT /api/games/:id`, `DELETE /api/games/:id`
- Every response has a small delay, so you can see loading states.
- Reload the page and the data is back to the start. Broke something? Press F5.

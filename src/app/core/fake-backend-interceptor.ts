import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { Observable, map, timer } from 'rxjs';
import { BoardGame } from '../games/board-game';
import { GAMES } from '../games/games.data';

/**
 * Fake backend: answers every request to /api/games itself, so the app works
 * without a real server. All other requests pass through untouched.
 *
 * The "database" is an in-memory copy of the seed data.
 * Reload the page and everything is back to the seed.
 */

// Demo knobs: raise the delay to show loading states, or flip the flag to
// make every /api/games request fail with a 500.
const DELAY_MS = 300;
const SIMULATE_SERVER_ERROR = false;

const API_URL = '/api/games';

let games: BoardGame[] = structuredClone(GAMES);

export const fakeBackendInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(API_URL)) {
    return next(req);
  }

  if (SIMULATE_SERVER_ERROR) {
    return respondWithError(req, 500, 'Internal Server Error');
  }

  // "/api/games" -> no id, "/api/games/catan" -> id "catan"
  const id = req.url.slice(API_URL.length + 1) || undefined;

  switch (req.method) {
    case 'GET':
      return id ? getGame(req, id) : respond(sortByName(games));
    case 'POST':
      return createGame(req as HttpRequest<Omit<BoardGame, 'id'>>);
    case 'PUT':
      return id ? updateGame(req as HttpRequest<BoardGame>, id) : respondWithError(req, 405, 'Method Not Allowed');
    case 'DELETE':
      return id ? deleteGame(req, id) : respondWithError(req, 405, 'Method Not Allowed');
    default:
      return respondWithError(req, 405, 'Method Not Allowed');
  }
};

function getGame(req: HttpRequest<unknown>, id: string): Observable<HttpEvent<unknown>> {
  const game = games.find((g) => g.id === id);
  return game ? respond(game) : respondWithError(req, 404, 'Not Found');
}

function createGame(req: HttpRequest<Omit<BoardGame, 'id'>>): Observable<HttpEvent<unknown>> {
  if (!req.body) {
    return respondWithError(req, 400, 'Bad Request');
  }
  // Like a real backend, the server decides the id of a new game.
  const created: BoardGame = { ...req.body, id: crypto.randomUUID() };
  games = [...games, created];
  return respond(created, 201);
}

function updateGame(req: HttpRequest<BoardGame>, id: string): Observable<HttpEvent<unknown>> {
  if (!req.body) {
    return respondWithError(req, 400, 'Bad Request');
  }
  if (!games.some((g) => g.id === id)) {
    return respondWithError(req, 404, 'Not Found');
  }
  // The id in the URL wins over whatever id is in the body.
  const updated: BoardGame = { ...req.body, id };
  games = games.map((g) => (g.id === id ? updated : g));
  return respond(updated);
}

function deleteGame(req: HttpRequest<unknown>, id: string): Observable<HttpEvent<unknown>> {
  if (!games.some((g) => g.id === id)) {
    return respondWithError(req, 404, 'Not Found');
  }
  games = games.filter((g) => g.id !== id);
  return respond(null, 204);
}

/** Like a real backend: the list always comes back in the same order, also with new games. */
function sortByName(list: BoardGame[]): BoardGame[] {
  return [...list].sort((a, b) => a.name.localeCompare(b.name));
}

/** Successful response after a delay. Always a copy, so callers can't change the "database". */
function respond(body: unknown, status = 200): Observable<HttpEvent<unknown>> {
  return timer(DELAY_MS).pipe(
    map(() => new HttpResponse({ status, body: structuredClone(body) })),
  );
}

/** Error response after a delay, the same way HttpClient reports a failed request. */
function respondWithError(
  req: HttpRequest<unknown>,
  status: number,
  statusText: string,
): Observable<HttpEvent<unknown>> {
  return timer(DELAY_MS).pipe(
    map(() => {
      throw new HttpErrorResponse({ status, statusText, url: req.url });
    }),
  );
}

const SESSION_KEY = "videoke_session_id";
const NAME_KEY = "videoke_display_name";

/** Encapsulates browser session persistence for anonymous users. */
export class SessionService {
  getSessionId(): string {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  }

  getDisplayName(): string {
    return localStorage.getItem(NAME_KEY) || "";
  }

  setDisplayName(name: string): void {
    localStorage.setItem(NAME_KEY, name);
  }

  getInviteLink(code: string): string {
    return `${window.location.origin}/room/${code}`;
  }
}

export const sessionService = new SessionService();

type Step = "link" | "name" | "price" | "obs";

interface Session {
  step: Step;
  link?: string;
  name?: string;
  price?: string;
  obs?: string;
}

const sessions = new Map<number, Session>();

export function getSession(userId: number): Session {
  if (!sessions.has(userId)) {
    sessions.set(userId, { step: "link" });
  }
  return sessions.get(userId)!;
}

export function resetSession(userId: number) {
  sessions.set(userId, { step: "link" });
}
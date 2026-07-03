import { httpClient } from "@/core/api/httpClient";
import type { Room } from "@/features/room/types";

/**
 * Repository pattern — isolates API endpoints from UI/hooks.
 * Single responsibility: data access for room domain.
 */
export class RoomRepository {
  createRoom(name: string, hostName: string, sessionId: string): Promise<Room> {
    return httpClient.request<Room>("/rooms/", {
      method: "POST",
      body: JSON.stringify({ name, host_name: hostName, session_id: sessionId }),
    });
  }

  getRoom(code: string): Promise<Room> {
    return httpClient.request<Room>(`/rooms/${code}/`);
  }

  joinRoom(code: string, displayName: string, sessionId: string): Promise<Room> {
    return httpClient.request<Room>(`/rooms/${code}/join/`, {
      method: "POST",
      body: JSON.stringify({ display_name: displayName, session_id: sessionId }),
    });
  }

  addToQueue(
    code: string,
    youtubeUrl: string,
    addedByName: string,
    sessionId: string,
    title = ""
  ): Promise<unknown> {
    return httpClient.request(`/rooms/${code}/queue/`, {
      method: "POST",
      body: JSON.stringify({
        youtube_url: youtubeUrl,
        added_by_name: addedByName,
        session_id: sessionId,
        title,
      }),
    });
  }

  skipSong(code: string, sessionId: string): Promise<Room> {
    return httpClient.request<Room>(`/rooms/${code}/skip/`, {
      method: "POST",
      body: JSON.stringify({ session_id: sessionId }),
    });
  }

  removeFromQueue(code: string, itemId: string, sessionId: string): Promise<Room> {
    return httpClient.request<Room>(`/rooms/${code}/queue/${itemId}/`, {
      method: "DELETE",
      body: JSON.stringify({ session_id: sessionId }),
    });
  }

  sendReaction(code: string, emoji: string, sender: string): Promise<void> {
    return httpClient.request(`/rooms/${code}/reactions/`, {
      method: "POST",
      body: JSON.stringify({ emoji, sender }),
    });
  }

  sendApplause(code: string, sender: string): Promise<void> {
    return httpClient.request(`/rooms/${code}/applause/`, {
      method: "POST",
      body: JSON.stringify({ sender }),
    });
  }

  transferHost(code: string, sessionId: string, participantId: string): Promise<Room> {
    return httpClient.request<Room>(`/rooms/${code}/transfer-host/`, {
      method: "POST",
      body: JSON.stringify({ session_id: sessionId, participant_id: participantId }),
    });
  }
}

export const roomRepository = new RoomRepository();

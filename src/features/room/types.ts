export interface QueueItem {
  id: string;
  youtube_url: string;
  video_id: string;
  title: string;
  added_by_name: string;
  position: number;
  status: "queued" | "playing" | "done";
  created_at: string;
}

export interface Participant {
  id: string;
  session_id: string;
  display_name: string;
  is_host: boolean;
  joined_at: string;
}

export interface Room {
  id: string;
  code: string;
  name: string;
  host_session_id: string;
  is_active: boolean;
  created_at: string;
  participants: Participant[];
  queue_items: QueueItem[];
  now_playing: QueueItem | null;
}

export interface FloatingReaction {
  id: string;
  emoji: string;
  sender: string;
  x: number;
}

export interface WsMessage {
  type: string;
  data: unknown;
}

export interface CreateRoomPayload {
  name: string;
  host_name: string;
  session_id: string;
}

export interface JoinRoomPayload {
  display_name: string;
  session_id: string;
}

export interface AddQueuePayload {
  youtube_url: string;
  added_by_name: string;
  session_id: string;
  title?: string;
}

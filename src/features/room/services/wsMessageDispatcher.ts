import type { Room, WsMessage } from "@/features/room/types";
import { ROOM_EVENT } from "@/features/room/constants";

export interface WsHandlerContext {
  setRoom: (room: Room) => void;
  syncRoom: (room: Room) => void;
  addReaction: (emoji: string, sender: string) => void;
  triggerApplause: () => void;
  onRoomUpdate?: (room: Room) => void;
}

/** Strategy interface for WebSocket message handling. */
export interface WsMessageHandler {
  canHandle(type: string): boolean;
  handle(message: WsMessage, ctx: WsHandlerContext): void;
}

function isRoomPayload(data: unknown): data is Room {
  if (typeof data !== "object" || data === null) return false;
  const room = data as Room;
  return (
    typeof room.code === "string" &&
    Array.isArray(room.queue_items) &&
    Array.isArray(room.participants)
  );
}

class RoomStateHandler implements WsMessageHandler {
  canHandle(type: string): boolean {
    return (
      type === ROOM_EVENT.QUEUE_UPDATED ||
      type === ROOM_EVENT.HOST_CHANGED ||
      type === ROOM_EVENT.PARTICIPANT_JOINED
    );
  }

  handle(message: WsMessage, ctx: WsHandlerContext): void {
    if (!isRoomPayload(message.data)) return;
    ctx.syncRoom(message.data);
    ctx.onRoomUpdate?.(message.data);
  }
}

class ReactionHandler implements WsMessageHandler {
  canHandle(type: string): boolean {
    return type === ROOM_EVENT.REACTION;
  }

  handle(message: WsMessage, ctx: WsHandlerContext): void {
    const { emoji, sender } = message.data as { emoji: string; sender: string };
    ctx.addReaction(emoji, sender);
  }
}

class ApplauseHandler implements WsMessageHandler {
  canHandle(type: string): boolean {
    return type === ROOM_EVENT.APPLAUSE;
  }

  handle(_message: WsMessage, ctx: WsHandlerContext): void {
    ctx.triggerApplause();
  }
}

/** Chain-of-responsibility dispatcher for inbound WebSocket events. */
export class WsMessageDispatcher {
  private readonly handlers: WsMessageHandler[] = [
    new RoomStateHandler(),
    new ReactionHandler(),
    new ApplauseHandler(),
  ];

  dispatch(message: WsMessage, ctx: WsHandlerContext): void {
    const handler = this.handlers.find((h) => h.canHandle(message.type));
    handler?.handle(message, ctx);
  }
}

export const wsMessageDispatcher = new WsMessageDispatcher();

type EventHandler<T = any> = (data: T) => void;

interface EventMap {
  [event: string]: EventHandler[];
}

interface EmitEventsInterface {
  socket: Record<string, unknown>;
  events: EventMap;
  dispatch: <T = any>(event: string, data: T) => void;
  subscribe: <T = any>(
    event: string,
    handler: EventHandler<T>
  ) => EventHandler<T>;
  unsubscribe: <T = any>(event: string, handler?: EventHandler<T>) => void;
}

export const EmitEvents: EmitEventsInterface = {
  socket: {},
  events: {},

  dispatch(event, data) {
    const handlers = this.events[event];
    if (handlers) {
      handlers.forEach((handler) => handler(data));
    }
  },

  subscribe(event, handler) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(handler);
    return handler;
  },

  unsubscribe(event, handler) {
    if (!this.events[event]) return;

    if (!handler) {
      delete this.events[event];
    } else {
      this.events[event] = this.events[event].filter((h) => h !== handler);
    }
  },
};

const GoalEvent = {
  System: 'system',
  Complete: 'goalComplete',
};

class EventMessage {
  constructor(from, goal, type = GoalEvent.Complete) {
    this.from = from;
    this.goal = goal;
    this.type = type;
  }
}

class GoalEventNotifier {
  events = [];
  handlers = [];

  constructor() {
    let port = window.location.port;
    const protocol = window.location.protocol === 'http:' ? 'ws' : 'wss';
    this.socket = new WebSocket(`${protocol}://${window.location.hostname}:${port}/ws`);
    this.socket.onopen = (event) => {
      this.receiveEvent(new EventMessage('Startup', 'connected', GoalEvent.System));
    };
    this.socket.onclose = (event) => {
      this.receiveEvent(new EventMessage('Startup', 'disconnected', GoalEvent.System));
    };
    this.socket.onmessage = async (msg) => {
      try {
        const event = JSON.parse(await msg.data.text());
        this.receiveEvent(event);
      } catch {}
    };
  }

  broadcastEvent(from, goal, type = GoalEvent.Complete) {
    if (this.socket.readyState !== WebSocket.OPEN) return false;
    const event = new EventMessage(from, goal, type);
    this.socket.send(JSON.stringify(event));
    return true;
  }

  addHandler(handler) {
    this.handlers.push(handler);
  }

  removeHandler(handler) {
    this.handlers = this.handlers.filter((h) => h !== handler);
  }

  receiveEvent(event) {
    this.events.push(event);

    this.handlers.forEach((handler) => {
      handler(event);
    });
  }
}

const GoalNotifier = new GoalEventNotifier();
export { GoalEvent, GoalNotifier };

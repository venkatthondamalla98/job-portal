class WebSocketManager {
  constructor() {
    this.connections = new Map();
  }

  addConnection(userId, ws) {
    if (!this.connections.has(userId)) {
      this.connections.set(userId, new Set());
    }
    this.connections.get(userId).add(ws);
    console.log(`User ${userId} connected. Total connections: ${this.connections.get(userId).size}`);
  }

  removeConnection(userId, ws) {
    if (this.connections.has(userId)) {
      this.connections.get(userId).delete(ws);
      if (this.connections.get(userId).size === 0) {
        this.connections.delete(userId);
      }
      console.log(`User ${userId} disconnected`);
    }
  }

  sendToUser(userId, data) {
    if (this.connections.has(userId)) {
      const message = JSON.stringify(data);
      this.connections.get(userId).forEach(ws => {
        if (ws.readyState === 1) { // OPEN
          ws.send(message);
        }
      });
    }
  }

  broadcast(data) {
    const message = JSON.stringify(data);
    this.connections.forEach((wsSet) => {
      wsSet.forEach(ws => {
        if (ws.readyState === 1) {
          ws.send(message);
        }
      });
    });
  }
}

const wsManager = new WebSocketManager();
module.exports = wsManager;
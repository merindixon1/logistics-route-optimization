const Route = require('../models/Route');
const Hub = require('../models/Hub');

class GraphService {
  constructor() {
    this.adjacencyList = new Map();
  }

  // Build the graph from the database
  async buildGraph() {
    this.adjacencyList.clear();
    const hubs = await Hub.find();
    
    hubs.forEach(hub => {
      this.adjacencyList.set(hub._id.toString(), []);
    });

    const routes = await Route.find({ isBlocked: false });

    routes.forEach(route => {
      const sourceId = route.source.toString();
      const destId = route.destination.toString();
      
      if (this.adjacencyList.has(sourceId)) {
        this.adjacencyList.get(sourceId).push({
          node: destId,
          weight: this.calculateWeight(route),
          routeData: route
        });
      }
    });
  }

  calculateWeight(route) {
    let trafficMultiplier = 1;
    if (route.trafficCondition === 'Moderate') trafficMultiplier = 1.5;
    if (route.trafficCondition === 'Heavy') trafficMultiplier = 2.5;

    // Weight formula: (Distance * 1) + (TravelTime * trafficMultiplier * 2) + (FuelCost * 1)
    // You can adjust these coefficients based on business needs
    return (route.distance * 1) + (route.travelTime * trafficMultiplier * 2) + (route.fuelCost * 1);
  }

  // Question 1 & 2: Dijkstra's Algorithm
  async getOptimalRoute(startHubId, endHubId) {
    await this.buildGraph();

    if (!this.adjacencyList.has(startHubId) || !this.adjacencyList.has(endHubId)) {
      throw new Error("Invalid start or end hub");
    }

    const distances = new Map();
    const previous = new Map();
    const unvisited = new Set(this.adjacencyList.keys());

    // Initialize distances
    for (let node of this.adjacencyList.keys()) {
      distances.set(node, Infinity);
      previous.set(node, null);
    }
    distances.set(startHubId, 0);

    while (unvisited.size > 0) {
      // Get the unvisited node with the smallest distance
      let currentNode = null;
      let minDistance = Infinity;
      for (let node of unvisited) {
        if (distances.get(node) < minDistance) {
          currentNode = node;
          minDistance = distances.get(node);
        }
      }

      if (currentNode === null || currentNode === endHubId) break;

      unvisited.delete(currentNode);

      const neighbors = this.adjacencyList.get(currentNode) || [];
      for (let neighbor of neighbors) {
        if (!unvisited.has(neighbor.node)) continue;

        let altDistance = distances.get(currentNode) + neighbor.weight;
        if (altDistance < distances.get(neighbor.node)) {
          distances.set(neighbor.node, altDistance);
          previous.set(neighbor.node, {
            node: currentNode,
            routeData: neighbor.routeData
          });
        }
      }
    }

    if (distances.get(endHubId) === Infinity) {
      return { path: [], totalCost: Infinity, message: "No path exists between these hubs" };
    }

    // Reconstruct the path
    const path = [];
    let currentNode = endHubId;
    let totalCost = distances.get(endHubId);

    while (previous.get(currentNode)) {
      const prevData = previous.get(currentNode);
      path.unshift(prevData.routeData); // Store the route details
      currentNode = prevData.node;
    }

    // path contains the array of edges
    return { path, totalCost };
  }

  // Question 3: Circular Route Detection
  async detectCycles() {
    await this.buildGraph();
    const visited = new Set();
    const recursionStack = new Set();
    const cycles = [];

    const dfs = (node, path) => {
      visited.add(node);
      recursionStack.add(node);
      path.push(node);

      const neighbors = this.adjacencyList.get(node) || [];
      for (let neighbor of neighbors) {
        if (!visited.has(neighbor.node)) {
          dfs(neighbor.node, [...path]);
        } else if (recursionStack.has(neighbor.node)) {
          // Cycle detected
          const cycleStartIndex = path.indexOf(neighbor.node);
          const cyclePath = path.slice(cycleStartIndex);
          cyclePath.push(neighbor.node); // Complete the circle
          cycles.push(cyclePath);
        }
      }

      recursionStack.delete(node);
    };

    for (let node of this.adjacencyList.keys()) {
      if (!visited.has(node)) {
        dfs(node, []);
      }
    }

    return cycles;
  }
}

module.exports = new GraphService();

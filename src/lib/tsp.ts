/**
 * TSP Solver using Held-Karp (Dynamic Programming)
 * Time complexity: O(n^2 * 2^n)
 */

export interface City {
  id: string;
  name: string;
}

export interface TSPResult {
  route: string[];
  distance: number;
}

export function solveTSP(cities: City[], distanceMatrix: number[][]): TSPResult | null {
  const n = cities.length;
  if (n < 2) return null;

  // Memoization table: dp[mask][lastCity] = minimal distance
  // mask: bitmask of visited cities
  // lastCity: the city we just arrived at
  const dp: number[][] = Array.from({ length: 1 << n }, () => Array(n).fill(Infinity));
  const parent: number[][] = Array.from({ length: 1 << n }, () => Array(n).fill(-1));

  // Base case: starting from the first city (index 0)
  dp[1][0] = 0;

  for (let mask = 1; mask < (1 << n); mask++) {
    for (let u = 0; u < n; u++) {
      if (!(mask & (1 << u)) || dp[mask][u] === Infinity) continue;

      for (let v = 0; v < n; v++) {
        if (mask & (1 << v)) continue; // Already visited

        const nextMask = mask | (1 << v);
        const dist = dp[mask][u] + distanceMatrix[u][v];

        if (dist < dp[nextMask][v]) {
          dp[nextMask][v] = dist;
          parent[nextMask][v] = u;
        }
      }
    }
  }

  // Return to starting city (index 0)
  let minDistance = Infinity;
  let lastCity = -1;
  const fullMask = (1 << n) - 1;

  for (let i = 1; i < n; i++) {
    const totalDist = dp[fullMask][i] + distanceMatrix[i][0];
    if (totalDist < minDistance) {
      minDistance = totalDist;
      lastCity = i;
    }
  }

  if (lastCity === -1) return null;

  // Reconstruct route
  const routeIndices: number[] = [];
  let currMask = fullMask;
  let currCity = lastCity;

  while (currCity !== -1) {
    routeIndices.push(currCity);
    const prevCity = parent[currMask][currCity];
    currMask ^= (1 << currCity);
    currCity = prevCity;
  }

  // Start with city 0
  const route = [cities[0].name, ...routeIndices.reverse().map(i => cities[i].name), cities[0].name];

  return {
    route,
    distance: minDistance
  };
}

class UnionFind {
  constructor(n) {
    this.parent = Array(n).fill(0).map((_, i) => i);
    this.rank = Array(n).fill(0);
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    let rootX = this.find(x);
    let rootY = this.find(y);

    if (rootX === rootY) return false;

    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    return true;
  }
}

class Kruskal {
  static kruskalMST(vertices, edges) {
    edges.sort((a, b) => a.weight - b.weight);

    const uf = new UnionFind(vertices);
    const mst = [];
    let totalWeight = 0;

    for (let edge of edges) {
      if (uf.union(edge.u, edge.v)) {
        mst.push(edge);
        totalWeight += edge.weight;
      }
    }

    return { mst, totalWeight };
  }
}

module.exports = Kruskal;

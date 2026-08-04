/**
 * DependencyRegistry for BackQL
 * Manages, deduplicates, and exports project dependencies and devDependencies.
 */
export class DependencyRegistry {
  constructor() {
    this.dependencies = new Map();
    this.devDependencies = new Map();
  }

  addDependency(name, version = "latest") {
    this.dependencies.set(name, version);
  }

  addDevDependency(name, version = "latest") {
    this.devDependencies.set(name, version);
  }

  addManyDependencies(depsObj = {}) {
    for (const [name, version] of Object.entries(depsObj)) {
      this.addDependency(name, version);
    }
  }

  addManyDevDependencies(depsObj = {}) {
    for (const [name, version] of Object.entries(depsObj)) {
      this.addDevDependency(name, version);
    }
  }

  getDependencies() {
    return Object.fromEntries(this.dependencies);
  }

  getDevDependencies() {
    return Object.fromEntries(this.devDependencies);
  }
}

/**
 * Pipeline Engine for BackQL
 * Executes sequential steps with automatic rollback support on failure.
 */
export class Pipeline {
  constructor() {
    this.steps = [];
    this.executedSteps = [];
  }

  use(step) {
    this.steps.push(step);
    return this;
  }

  async execute(context) {
    for (const step of this.steps) {
      try {
        if (typeof step.run === "function") {
          await step.run(context);
        } else if (typeof step === "function") {
          await step(context);
        }
        this.executedSteps.push(step);
      } catch (error) {
        console.error(`\n❌ Error in pipeline step '${step.name || "Anonymous"}': ${error.message}`);
        await this.rollback(context);
        throw error;
      }
    }
  }

  async rollback(context) {
    console.log("\n🔄 Initiating pipeline rollback...");
    const stepsToRollback = [...this.executedSteps].reverse();
    for (const step of stepsToRollback) {
      if (typeof step.rollback === "function") {
        try {
          await step.rollback(context);
          console.log(`  ✓ Rolled back: ${step.name}`);
        } catch (err) {
          console.error(`  ❌ Failed rollback for '${step.name}':`, err.message);
        }
      }
    }
  }
}

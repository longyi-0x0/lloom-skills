const { readFileSync } = require("node:fs");
const { join } = require("node:path");

exports.references = {
  project: readFileSync(join(__dirname, "lloom/references/project.md"), "utf8"),
  design: readFileSync(join(__dirname, "lloom-design/references/design.md"), "utf8"),
  composition: readFileSync(join(__dirname, "lloom/references/composition.md"), "utf8"),
  editing: readFileSync(join(__dirname, "lloom-design/references/editing.md"), "utf8"),
  verification: readFileSync(join(__dirname, "lloom-design/references/verification.md"), "utf8"),
  refactor: readFileSync(join(__dirname, "lloom-refactor/references/refactor.md"), "utf8"),
};

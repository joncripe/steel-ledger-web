import { existsSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";

const label =
  /^(?!TODO|FIXME|HACK|XXX|NOTE)[A-Z][\w'&/.-]*(?: [\w'&/.-]+){0,4}(?<!\.)$/;
const pointer = /^See (\S+)$/;

// Label or pointer test
function isAllowed(text) {
  const target = pointer.exec(text)?.[1];
  if (target) return target.startsWith("https://") || existsSync(target);
  return label.test(text);
}

// Comment shape
const comments = {
  create(context) {
    return {
      Program() {
        let previousEnd = -1;
        for (const comment of context.sourceCode.getAllComments()) {
          const { start, end } = comment.loc;
          const stacked = start.line === previousEnd + 1;
          previousEnd = end.line;
          if (!stacked && isAllowed(comment.value.trim())) continue;
          context.report({
            loc: comment.loc,
            message:
              "Comments only say where something is: one line, either a label of up to five words (// HTTPS check) or a pointer (// See <repo path or https URL>). Put how it works in names, types or tests, and why in an ADR.",
          });
        }
      },
    };
  },
};

// Switched-off lint rules
const noDisable = {
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (!/^\s*(?:oxlint|eslint)-disable/.test(comment.value)) continue;
          context.report({
            loc: { start: { line: 1, column: 0 }, end: { line: 1, column: 0 } },
            message:
              "Don't switch lint rules off in code. Fix the cause, or change the rule in .oxlintrc.json.",
          });
        }
      },
    };
  },
};

const features = resolve("src/features");

// Feature folder lookup
function featureOf(path) {
  const inside = relative(features, path);
  return inside.startsWith("..") || resolve(inside) === inside
    ? null
    : inside.split(/[\\/]/)[0];
}

// Imports between features
const featureBoundaries = {
  create(context) {
    const importer = featureOf(context.filename);
    const isRoutes = resolve("src/routes.ts") === resolve(context.filename);

    // Single import check
    function check(source) {
      if (typeof source?.value !== "string" || !source.value.startsWith("."))
        return;
      const imported = featureOf(
        resolve(dirname(context.filename), source.value),
      );
      if (imported === null || imported === importer || isRoutes) return;
      context.report({
        node: source,
        message: importer
          ? `The ${importer} feature can't import from ${imported}. Move the shared code up to src/.`
          : "Only src/routes.ts imports from src/features/. Move the shared code up to src/.",
      });
    }

    return {
      ImportDeclaration: (node) => check(node.source),
      ExportNamedDeclaration: (node) => check(node.source),
      ExportAllDeclaration: (node) => check(node.source),
      ImportExpression: (node) => check(node.source),
    };
  },
};

export default {
  meta: { name: "steel-ledger" },
  rules: {
    comments,
    "no-disable": noDisable,
    "feature-boundaries": featureBoundaries,
  },
};

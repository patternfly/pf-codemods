import { Rule } from "eslint";
import { getFromPackage } from "./getFromPackage";

const ruleTester = require("../ruletester");

/**
 * A throwaway rule that reports the local names `getFromPackage` resolves for a
 * given package. RuleTester then asserts which imports the package matcher
 * includes (invalid cases) and excludes (valid cases), exercising the real
 * `filterByPackageName` gate end-to-end.
 */
function makeProbeRule(packageName: string): Rule.RuleModule {
  return {
    meta: { type: "problem", schema: [] },
    create(context) {
      return {
        "Program:exit"(node: any) {
          const { imports } = getFromPackage(context, packageName);
          const names = imports.map((imp) => imp.local.name).join(",");
          if (names) {
            context.report({ node, message: `resolved:${names}` });
          }
        },
      };
    },
  };
}

ruleTester.run(
  "getFromPackage (@rh-felt/react-core)",
  makeProbeRule("@rh-felt/react-core"),
  {
    valid: [
      // A different @rh-felt package must not match react-core.
      { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton />` },
      // A different scope must not match.
      { code: `import { Button } from '@patternfly/react-core'; <Button />` },
      // No relevant import at all.
      { code: `<FeltButton />` },
    ],
    invalid: [
      {
        code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton />`,
        errors: [{ message: `resolved:FeltButton` }],
      },
      {
        // Subpath import — the behavior this fix enables for @rh-felt.
        code: `import { FeltButton } from '@rh-felt/react-core/dist/esm/components/FeltButton'; <FeltButton />`,
        errors: [{ message: `resolved:FeltButton` }],
      },
      {
        // Aliased import resolves to the local name.
        code: `import { FeltButton as FB } from '@rh-felt/react-core'; <FB />`,
        errors: [{ message: `resolved:FB` }],
      },
    ],
  }
);

ruleTester.run(
  "getFromPackage (@patternfly/react-core)",
  makeProbeRule("@patternfly/react-core"),
  {
    valid: [
      { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton />` },
      { code: `import { Button } from '@patternfly/react-styles'; <Button />` },
    ],
    invalid: [
      {
        code: `import { Button } from '@patternfly/react-core'; <Button />`,
        errors: [{ message: `resolved:Button` }],
      },
      {
        code: `import { Button } from '@patternfly/react-core/dist/esm/components/Button'; <Button />`,
        errors: [{ message: `resolved:Button` }],
      },
    ],
  }
);

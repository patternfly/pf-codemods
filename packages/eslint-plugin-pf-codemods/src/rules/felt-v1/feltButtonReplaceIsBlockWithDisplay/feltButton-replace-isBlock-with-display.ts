import { Rule } from "eslint";
import { JSXElement } from "estree-jsx";
import {
  getFromPackage,
  getAttribute,
  getAttributeValue,
  ensureImports,
} from "../../helpers";
import { ImportSpecifierWithParent } from "../../helpers/interfaces";

const message =
  "isBlock prop for FeltButton has been deprecated. Use display={FeltButtonDisplay.block} instead.";

// https://github.com/patternfly/patternfly-react/pull/00000
module.exports = {
  meta: { fixable: "code" },
  create: function (context: Rule.RuleContext) {
    const packageName = "@rh-felt/react-core";
    const { imports } = getFromPackage(context, packageName);
    const feltButtonImport = imports.find(
      (specifier) => specifier.imported.name === "FeltButton"
    );

    if (!feltButtonImport) {
      return {};
    }

    let needsDisplayEnum = false;

    return {
      JSXElement(node: JSXElement) {
        const opening = node.openingElement;
        if (
          opening.name.type !== "JSXIdentifier" ||
          opening.name.name !== feltButtonImport.local.name
        ) {
          return;
        }

        const isBlockProp = getAttribute(opening, "isBlock");
        if (!isBlockProp) {
          return;
        }

        // Resolve the boolean value: bare `isBlock` is true; `isBlock={true|false}`
        // resolves to the literal; anything non-static (e.g. a member expression)
        // is left for manual migration (report only, no fix).
        let boolValue: boolean | undefined;
        if (isBlockProp.value === null) {
          boolValue = true;
        } else {
          const resolved = getAttributeValue(context, isBlockProp.value);
          boolValue =
            resolved.type === "Literal" && typeof resolved.value === "boolean"
              ? resolved.value
              : undefined;
        }

        const displayAlreadySet = getAttribute(opening, "display");
        const shouldReplace = boolValue === true && !displayAlreadySet;
        const shouldRemove =
          boolValue === false || (boolValue === true && !!displayAlreadySet);

        if (shouldReplace) {
          needsDisplayEnum = true;
        }

        context.report({
          node,
          message,
          fix(fixer) {
            if (shouldReplace) {
              return fixer.replaceText(
                isBlockProp,
                "display={FeltButtonDisplay.block}"
              );
            }
            if (shouldRemove) {
              const prevToken = context.sourceCode.getTokenBefore(isBlockProp);
              const start = prevToken
                ? prevToken.range[1]
                : isBlockProp.range![0];
              return fixer.removeRange([start, isBlockProp.range![1]]);
            }
            // Non-static value — report only.
            return null;
          },
        });
      },
      "Program:exit"() {
        if (!needsDisplayEnum) {
          return;
        }
        const importDeclaration = (feltButtonImport as ImportSpecifierWithParent)
          .parent;
        if (importDeclaration) {
          ensureImports(context, importDeclaration, packageName, [
            "FeltButtonDisplay",
          ]);
        }
      },
    };
  },
};

import { Rule } from "eslint";
import { JSXAttribute, JSXElement } from "estree-jsx";
import {
  getFromPackage,
  getAttribute,
  getAttributeValue,
  ensureImports,
} from "../../helpers";
import { ImportSpecifierWithParent } from "../../helpers/interfaces";

const statusByVariant: Record<string, string> = {
  danger: "danger",
  warning: "warning",
};
const variantMessage =
  'The "danger" and "warning" variants are now expressed via the status prop (FeltButtonStatus) on FeltButton.';
const isDangerMessage =
  "The isDanger prop is now expressed via status={FeltButtonStatus.danger} on FeltButton.";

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

    let needsStatusEnum = false;

    const removeAttributeFix = (
      fixer: Rule.RuleFixer,
      attribute: JSXAttribute
    ) => {
      const prevToken = context.sourceCode.getTokenBefore(attribute);
      const start = prevToken ? prevToken.range[1] : attribute.range![0];
      return fixer.removeRange([start, attribute.range![1]]);
    };

    return {
      JSXElement(node: JSXElement) {
        const opening = node.openingElement;
        if (
          opening.name.type !== "JSXIdentifier" ||
          opening.name.name !== feltButtonImport.local.name
        ) {
          return;
        }

        const statusAlreadySet = getAttribute(opening, "status");

        // variant="danger" | "warning"
        const variantProp = getAttribute(opening, "variant");
        if (variantProp) {
          const resolved = getAttributeValue(context, variantProp.value);
          if (resolved.type === "string" && resolved.value in statusByVariant) {
            const status = statusByVariant[resolved.value];
            const willAddStatus = !statusAlreadySet;
            if (willAddStatus) {
              needsStatusEnum = true;
            }
            context.report({
              node,
              message: variantMessage,
              fix(fixer) {
                return willAddStatus
                  ? fixer.replaceText(
                      variantProp,
                      `status={FeltButtonStatus.${status}}`
                    )
                  : removeAttributeFix(fixer, variantProp);
              },
            });
          }
        }

        // isDanger
        const isDangerProp = getAttribute(opening, "isDanger");
        if (isDangerProp) {
          const willAddStatus = !statusAlreadySet;
          if (willAddStatus) {
            needsStatusEnum = true;
          }
          context.report({
            node,
            message: isDangerMessage,
            fix(fixer) {
              return willAddStatus
                ? fixer.replaceText(
                    isDangerProp,
                    "status={FeltButtonStatus.danger}"
                  )
                : removeAttributeFix(fixer, isDangerProp);
            },
          });
        }
      },
      "Program:exit"() {
        if (!needsStatusEnum) {
          return;
        }
        const importDeclaration = (feltButtonImport as ImportSpecifierWithParent)
          .parent;
        if (importDeclaration) {
          ensureImports(context, importDeclaration, packageName, [
            "FeltButtonStatus",
          ]);
        }
      },
    };
  },
};

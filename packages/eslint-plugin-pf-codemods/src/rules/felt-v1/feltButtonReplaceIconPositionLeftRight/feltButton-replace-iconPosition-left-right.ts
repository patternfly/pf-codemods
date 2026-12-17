import { Rule } from "eslint";
import { JSXElement } from "estree-jsx";
import {
  getFromPackage,
  getAttribute,
  getAttributeValue,
  getNodeForAttributeFixer,
} from "../../helpers";

const valueMap: Record<string, string> = { left: "start", right: "end" };
const message = `iconPosition values "left" and "right" are not supported on FeltButton. Use "start" and "end".`;

// https://github.com/patternfly/patternfly-react/pull/00000
module.exports = {
  meta: { fixable: "code" },
  create: function (context: Rule.RuleContext) {
    const { imports } = getFromPackage(context, "@rh-felt/react-core");
    const feltButtonImport = imports.find(
      (specifier) => specifier.imported.name === "FeltButton"
    );

    if (!feltButtonImport) {
      return {};
    }

    return {
      JSXElement(node: JSXElement) {
        const opening = node.openingElement;
        if (
          opening.name.type !== "JSXIdentifier" ||
          opening.name.name !== feltButtonImport.local.name
        ) {
          return;
        }

        const iconPositionProp = getAttribute(opening, "iconPosition");
        if (!iconPositionProp) {
          return;
        }

        const resolved = getAttributeValue(context, iconPositionProp.value);
        if (resolved.type !== "string" || !(resolved.value in valueMap)) {
          return;
        }

        const newValue = valueMap[resolved.value];

        context.report({
          node,
          message,
          fix(fixer) {
            const valueNode = getNodeForAttributeFixer(
              context,
              iconPositionProp
            );
            if (!valueNode) {
              return null;
            }
            return fixer.replaceText(valueNode, `"${newValue}"`);
          },
        });
      },
    };
  },
};

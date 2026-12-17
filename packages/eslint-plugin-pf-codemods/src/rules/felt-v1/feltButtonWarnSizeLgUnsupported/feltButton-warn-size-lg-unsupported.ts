import { Rule } from "eslint";
import { JSXElement } from "estree-jsx";
import { getFromPackage, getAttribute, getAttributeValue } from "../../helpers";

const message =
  'size="lg" is not supported on FeltButton. Large call-to-action styling should use the Felt CTA pattern.';

// https://github.com/patternfly/patternfly-react/pull/00000
module.exports = {
  meta: {},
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

        const sizeProp = getAttribute(opening, "size");
        if (!sizeProp) {
          return;
        }

        const resolved = getAttributeValue(context, sizeProp.value);
        if (resolved.type === "string" && resolved.value === "lg") {
          context.report({ node, message });
        }
      },
    };
  },
};

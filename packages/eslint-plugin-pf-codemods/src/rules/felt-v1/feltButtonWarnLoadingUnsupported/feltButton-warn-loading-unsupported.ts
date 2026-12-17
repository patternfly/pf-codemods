import { Rule } from "eslint";
import { JSXElement } from "estree-jsx";
import { getFromPackage, getAttribute } from "../../helpers";

const loadingProps = [
  "isLoading",
  "spinnerAriaValueText",
  "spinnerAriaLabel",
  "spinnerAriaLabelledBy",
];
const message =
  "FeltButton does not support a loading state yet (isLoading and spinnerAria* props). Handle loading externally or wait for Felt loading support.";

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

        const hasLoadingProp = loadingProps.some((prop) =>
          getAttribute(opening, prop)
        );

        if (hasLoadingProp) {
          context.report({ node, message });
        }
      },
    };
  },
};

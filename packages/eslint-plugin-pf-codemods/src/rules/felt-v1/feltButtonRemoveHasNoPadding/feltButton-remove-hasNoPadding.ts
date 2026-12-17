import { renameProps } from "../../helpers";

// https://github.com/patternfly/patternfly-react/pull/00000
module.exports = {
  meta: { fixable: "code" },
  create: renameProps(
    {
      FeltButton: {
        hasNoPadding: {
          newName: "",
          message:
            "hasNoPadding is not supported on FeltButton and has been removed.",
        },
      },
    },
    "@rh-felt/react-core"
  ),
};

const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-replace-danger-warning-variant-with-status";

const variantMessage =
  'The "danger" and "warning" variants are now expressed via the status prop (FeltButtonStatus) on FeltButton.';
const isDangerMessage =
  "The isDanger prop is now expressed via status={FeltButtonStatus.danger} on FeltButton.";

ruleTester.run(
  "feltButton-replace-danger-warning-variant-with-status",
  rule,
  {
    valid: [
      { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton variant="danger" />` },
      { code: `<FeltButton variant="danger" />` },
      { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="primary">X</FeltButton>` },
    ],
    invalid: [
      // variant="danger" → remove variant, add status + import
      {
        code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="danger">Delete</FeltButton>`,
        output: `import { FeltButton, FeltButtonStatus } from '@rh-felt/react-core'; <FeltButton status={FeltButtonStatus.danger}>Delete</FeltButton>`,
        errors: [
          { message: `add missing imports FeltButtonStatus from @rh-felt/react-core` },
          { message: variantMessage },
        ],
      },
      // variant="warning"
      {
        code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="warning">Proceed</FeltButton>`,
        output: `import { FeltButton, FeltButtonStatus } from '@rh-felt/react-core'; <FeltButton status={FeltButtonStatus.warning}>Proceed</FeltButton>`,
        errors: [
          { message: `add missing imports FeltButtonStatus from @rh-felt/react-core` },
          { message: variantMessage },
        ],
      },
      // isDanger on a secondary button → keep variant, add status + import
      {
        code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="secondary" isDanger>Delete</FeltButton>`,
        output: `import { FeltButton, FeltButtonStatus } from '@rh-felt/react-core'; <FeltButton variant="secondary" status={FeltButtonStatus.danger}>Delete</FeltButton>`,
        errors: [
          { message: `add missing imports FeltButtonStatus from @rh-felt/react-core` },
          { message: isDangerMessage },
        ],
      },
      // status already present → drop the variant, no import added
      {
        code: `import { FeltButton, FeltButtonStatus } from '@rh-felt/react-core'; <FeltButton variant="danger" status={FeltButtonStatus.warning}>X</FeltButton>`,
        output: `import { FeltButton, FeltButtonStatus } from '@rh-felt/react-core'; <FeltButton status={FeltButtonStatus.warning}>X</FeltButton>`,
        errors: [{ message: variantMessage }],
      },
    ],
  }
);

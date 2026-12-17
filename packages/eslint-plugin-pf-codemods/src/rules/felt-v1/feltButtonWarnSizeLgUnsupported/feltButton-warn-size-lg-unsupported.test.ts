const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-warn-size-lg-unsupported";

const message =
  'size="lg" is not supported on FeltButton. Large call-to-action styling should use the Felt CTA pattern.';

ruleTester.run("feltButton-warn-size-lg-unsupported", rule, {
  valid: [
    { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton size="lg" />` },
    { code: `<FeltButton size="lg" />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton size="sm" />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton>X</FeltButton>` },
  ],
  invalid: [
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton size="lg">Get started</FeltButton>`,
      errors: [{ message }],
    },
  ],
});

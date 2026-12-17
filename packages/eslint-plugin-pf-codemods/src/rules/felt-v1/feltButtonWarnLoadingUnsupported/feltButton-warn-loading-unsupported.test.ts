const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-warn-loading-unsupported";

const message =
  "FeltButton does not support a loading state yet (isLoading and spinnerAria* props). Handle loading externally or wait for Felt loading support.";

ruleTester.run("feltButton-warn-loading-unsupported", rule, {
  valid: [
    { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton isLoading />` },
    { code: `<FeltButton isLoading />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton>Save</FeltButton>` },
  ],
  invalid: [
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isLoading>Save</FeltButton>`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton spinnerAriaValueText="Saving">Save</FeltButton>`,
      errors: [{ message }],
    },
  ],
});

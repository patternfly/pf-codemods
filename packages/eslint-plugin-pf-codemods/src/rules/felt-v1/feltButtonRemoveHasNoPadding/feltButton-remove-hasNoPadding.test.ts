const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-remove-hasNoPadding";

ruleTester.run("feltButton-remove-hasNoPadding", rule, {
  valid: [
    { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton hasNoPadding />` },
    { code: `<FeltButton hasNoPadding />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="plain">X</FeltButton>` },
  ],
  invalid: [
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="plain" hasNoPadding>X</FeltButton>`,
      output: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="plain" >X</FeltButton>`,
      errors: [
        {
          message: `hasNoPadding is not supported on FeltButton and has been removed.`,
        },
      ],
    },
  ],
});

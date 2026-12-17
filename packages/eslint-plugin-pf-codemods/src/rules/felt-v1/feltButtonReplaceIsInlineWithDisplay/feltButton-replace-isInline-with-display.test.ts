const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-replace-isInline-with-display";

const message =
  "isInline prop is no longer supported on FeltButton. Use display={FeltButtonDisplay.inline} instead.";

ruleTester.run("feltButton-replace-isInline-with-display", rule, {
  valid: [
    { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton isInline />` },
    { code: `<FeltButton isInline />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton>X</FeltButton>` },
  ],
  invalid: [
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isInline>X</FeltButton>`,
      output: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton display={FeltButtonDisplay.inline}>X</FeltButton>`,
      errors: [
        { message: `add missing imports FeltButtonDisplay from @rh-felt/react-core` },
        { message },
      ],
    },
    {
      code: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton isInline={false}>X</FeltButton>`,
      output: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton>X</FeltButton>`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isInline={props.inline} />`,
      output: null,
      errors: [{ message }],
    },
  ],
});

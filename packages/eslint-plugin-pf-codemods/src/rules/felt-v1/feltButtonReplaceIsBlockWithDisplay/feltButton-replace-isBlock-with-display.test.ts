const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-replace-isBlock-with-display";

ruleTester.run("feltButton-replace-isBlock-with-display", rule, {
  valid: [
    // Not imported from @rh-felt/react-core.
    {
      code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton isBlock />`,
    },
    // No import at all.
    {
      code: `<FeltButton isBlock />`,
    },
    // No isBlock prop.
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton>Save</FeltButton>`,
    },
  ],
  invalid: [
    // Bare isBlock, enum not yet imported → replace + add the FeltButtonDisplay import.
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isBlock>Save</FeltButton>`,
      output: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton display={FeltButtonDisplay.block}>Save</FeltButton>`,
      errors: [
        { message: `add missing imports FeltButtonDisplay from @rh-felt/react-core` },
        {
          message: `isBlock prop for FeltButton has been deprecated. Use display={FeltButtonDisplay.block} instead.`,
        },
      ],
    },
    // Enum already imported → replace only.
    {
      code: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton isBlock />`,
      output: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton display={FeltButtonDisplay.block} />`,
      errors: [
        {
          message: `isBlock prop for FeltButton has been deprecated. Use display={FeltButtonDisplay.block} instead.`,
        },
      ],
    },
    // isBlock={false} → remove the prop, no display, no import.
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isBlock={false}>Save</FeltButton>`,
      output: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton>Save</FeltButton>`,
      errors: [
        {
          message: `isBlock prop for FeltButton has been deprecated. Use display={FeltButtonDisplay.block} instead.`,
        },
      ],
    },
    // display already present → drop isBlock (author's display wins).
    {
      code: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton isBlock display={FeltButtonDisplay.inline}>Save</FeltButton>`,
      output: `import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core'; <FeltButton display={FeltButtonDisplay.inline}>Save</FeltButton>`,
      errors: [
        {
          message: `isBlock prop for FeltButton has been deprecated. Use display={FeltButtonDisplay.block} instead.`,
        },
      ],
    },
    // Non-static value → report only, no fix.
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isBlock={props.block} />`,
      output: null,
      errors: [
        {
          message: `isBlock prop for FeltButton has been deprecated. Use display={FeltButtonDisplay.block} instead.`,
        },
      ],
    },
  ],
});

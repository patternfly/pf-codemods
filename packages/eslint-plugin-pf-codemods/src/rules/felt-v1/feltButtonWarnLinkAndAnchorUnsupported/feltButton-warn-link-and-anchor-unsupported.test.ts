const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-warn-link-and-anchor-unsupported";

const message =
  'FeltButton is an action button and does not support link/anchor behavior (variant="link", component, or href). Use a Felt link or CTA component instead.';

ruleTester.run("feltButton-warn-link-and-anchor-unsupported", rule, {
  valid: [
    { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton variant="link" />` },
    { code: `<FeltButton variant="link" />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="primary">X</FeltButton>` },
  ],
  invalid: [
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="link">Learn more</FeltButton>`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton component="a" href="/docs">Docs</FeltButton>`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton href="/docs">Docs</FeltButton>`,
      errors: [{ message }],
    },
  ],
});

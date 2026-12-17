const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-replace-iconPosition-left-right";

const message = `iconPosition values "left" and "right" are not supported on FeltButton. Use "start" and "end".`;

ruleTester.run("feltButton-replace-iconPosition-left-right", rule, {
  valid: [
    { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton iconPosition="left" />` },
    { code: `<FeltButton iconPosition="left" />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton iconPosition="start" />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton iconPosition="end" />` },
  ],
  invalid: [
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton iconPosition="left" />`,
      output: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton iconPosition="start" />`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton iconPosition="right" />`,
      output: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton iconPosition="end" />`,
      errors: [{ message }],
    },
  ],
});

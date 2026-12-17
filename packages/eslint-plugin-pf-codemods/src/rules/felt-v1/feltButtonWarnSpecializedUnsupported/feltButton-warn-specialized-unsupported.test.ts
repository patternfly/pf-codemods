const ruleTester = require("../../ruletester");
import * as rule from "./feltButton-warn-specialized-unsupported";

const message =
  "This Button feature (favorite, settings, hamburger, stateful, control, count, circle, docked, clicked, or expanded) is not supported on FeltButton. Migrate it manually.";

ruleTester.run("feltButton-warn-specialized-unsupported", rule, {
  valid: [
    { code: `import { FeltButton } from '@rh-felt/react-styles'; <FeltButton isFavorite />` },
    { code: `<FeltButton isSettings />` },
    { code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="primary">X</FeltButton>` },
  ],
  invalid: [
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isFavorite aria-label="Favorite" />`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton isHamburger aria-label="Menu" />`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="stateful" state="unread" aria-label="Notifications" />`,
      errors: [{ message }],
    },
    {
      code: `import { FeltButton } from '@rh-felt/react-core'; <FeltButton variant="control">Browse</FeltButton>`,
      errors: [{ message }],
    },
  ],
});

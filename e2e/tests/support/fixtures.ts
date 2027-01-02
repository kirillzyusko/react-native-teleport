import { test as base } from "e2e";

import type config from "../../e2e.config";

export const test = base.extend<object, object, typeof config>();

// Validate both datasource URLs before any migration or smoke-test mutation.
import { assertDisposableTestEnvironment } from "../src/tests/test-safety";

assertDisposableTestEnvironment();

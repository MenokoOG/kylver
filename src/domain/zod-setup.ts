import { z } from "zod";

// Zod speeds up object checks by building functions from strings, and first probes whether the
// page allows that. Our content security policy doesn't, and the browser reports even the caught
// probe as a violation. Turning the fast path off skips the probe. Our objects are small.
z.config({ jitless: true });

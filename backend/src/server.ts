import { createApp } from "./app.js";
import { config } from "./common/utils/config.js";

const app = createApp();

app.listen(config.port, () => {
  console.log(`AutoNexus backend listening on http://localhost:${config.port}`);
});

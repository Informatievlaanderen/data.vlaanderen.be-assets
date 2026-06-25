import { AssetExtractor } from "./extractor";
import { config } from "./config";
import path from "path";

async function main() {
  try {
    console.log("Starting asset extraction...");
    const extractor = new AssetExtractor(config.packages);
    await extractor.extractAssets();
    await extractor.copyDirectoryContents(
      path.join("src", "css"),
      path.join("assets", "css"),
      "src/css",
    );
    await extractor.copyDirectoryContents(
      path.join("src", "js"),
      path.join("assets", "js"),
      "src/js",
    );
    console.log("Asset extraction completed successfully.");
  } catch (error) {
    console.error("Error during asset extraction:", error);
    process.exit(1);
  }
}

main().catch(console.error);

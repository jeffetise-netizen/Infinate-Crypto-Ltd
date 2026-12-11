import fs from "node:fs";
import path from "node:path";
import { ethers } from "ethers";

const deploymentPath = path.resolve("deployments", "localhost-1337.json");
const TOKEN_ADDRESS = fs.existsSync(deploymentPath)
  ? JSON.parse(fs.readFileSync(deploymentPath, "utf8")).contractAddress
  : "0x3A220f351252089D385b29beca14e27F204c296A";

async function main() {
  const provider = new ethers.JsonRpcProvider(
    "http://127.0.0.1:8545"
  );

  const abi = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function totalSupply() view returns (uint256)"
  ];

  const token = new ethers.Contract(
    TOKEN_ADDRESS,
    abi,
    provider
  );

  console.log("Name:", await token.name());
  console.log("Symbol:", await token.symbol());
  console.log(
    "Supply:",
    (await token.totalSupply()).toString()
  );
}

main().catch(console.error);
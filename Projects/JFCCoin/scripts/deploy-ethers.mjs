import { ethers } from "ethers";
import fs from "fs";

const artifact = JSON.parse(
  fs.readFileSync(
    "./artifacts/contracts/JFCCoin.sol/JFCCoin.json",
    "utf8"
  )
);

const provider = new ethers.JsonRpcProvider(
  "http://127.0.0.1:8545"
);

async function main() {
  const accounts = await provider.listAccounts();

  console.log("Accounts:");
  console.log(accounts);

  const signer = await provider.getSigner();

  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    signer
  );

  const token = await factory.deploy(
    await signer.getAddress()
  );

  await token.waitForDeployment();

  console.log(
    "JFCCoin deployed:"
  );

  console.log(
    await token.getAddress()
  );
}

main().catch(console.error);
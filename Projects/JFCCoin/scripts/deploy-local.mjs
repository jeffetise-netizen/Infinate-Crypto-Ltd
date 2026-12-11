import { ethers } from "ethers";

async function main() {
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const signer = await provider.getSigner();
    const companyRecipient = "0x234CE19a5d5c1981a667370fa95103481BA618Ee";

    console.log("Deploying from signer:", await signer.getAddress());
    console.log("Minting 1,000,000 JFC to:", companyRecipient);

    const artifact = await import(
        "../artifacts/contracts/JFCCoin.sol/JFCCoin.json",
        { with: { type: "json" } }
    );

    const Factory = new ethers.ContractFactory(
        artifact.default.abi,
        artifact.default.bytecode,
        signer
    );

    const token = await Factory.deploy(companyRecipient);
    await token.waitForDeployment();

    const address = await token.getAddress();
    console.log("JFCCoin deployed to:", address);

    const bal = await token.balanceOf(companyRecipient);
    console.log("Verified Company JFC Balance:", ethers.formatUnits(bal, 18), "JFC");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});

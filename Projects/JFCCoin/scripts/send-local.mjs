import { ethers } from "ethers";

async function main() {
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const contractAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";
    const companyWallet = "0x234CE19a5d5c1981a667370fa95103481BA618Ee";
    const testRecipient = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8"; // Hardhat Account #1

    const artifact = await import(
        "../artifacts/contracts/JFCCoin.sol/JFCCoin.json",
        { with: { type: "json" } }
    );

    // Fund companyWallet with 1 ETH from Hardhat Account #0 for local gas
    const funder = await provider.getSigner(0);
    await (await funder.sendTransaction({ to: companyWallet, value: ethers.parseEther("1.0") })).wait();

    // Impersonate companyWallet on local Hardhat node using JsonRpcSigner
    await provider.send("hardhat_impersonateAccount", [companyWallet]);
    const companySigner = new ethers.JsonRpcSigner(provider, companyWallet);
    const token = new ethers.Contract(contractAddress, artifact.default.abi, companySigner);

    const tx = await token.transfer(testRecipient, ethers.parseUnits("250", 18));
    await tx.wait();

    const companyBal = await token.balanceOf(companyWallet);
    const recipientBal = await token.balanceOf(testRecipient);

    console.log("Local test transfer of 250 JFC succeeded!");
    console.log("Company Wallet Balance:", ethers.formatUnits(companyBal, 18), "JFC");
    console.log("Test Recipient Balance:", ethers.formatUnits(recipientBal, 18), "JFC");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});

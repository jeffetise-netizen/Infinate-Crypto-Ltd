import { CONFIG } from "./config.js";

let provider;
let signer;

window.connectWallet = async () => {

    if (!window.ethereum) {

        alert("Install MetaMask");
        return;
    }

    provider = new ethers.BrowserProvider(
        window.ethereum
    );

    await provider.send(
        "eth_requestAccounts",
        []
    );

    signer = await provider.getSigner();

    document.getElementById(
        "wallet"
    ).innerText = await signer.getAddress();
};

window.openExplorer = () => {

    window.open(
        CONFIG.explorer,
        "_blank"
    );

};
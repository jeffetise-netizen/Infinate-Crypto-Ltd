const TOKEN_ADDRESS =
"0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3";

const ABI = [
    "function balanceOf(address) view returns (uint256)",
    "function transfer(address,uint256) returns (bool)"
];

let provider;
let signer;
let contract;

async function refreshBalance() {

    const addr =
        await signer.getAddress();

    const bal =
        await contract.balanceOf(addr);

    document.getElementById(
        "walletInfo"
    ).textContent =
        "Wallet: " + addr;

    document.getElementById(
        "balanceInfo"
    ).textContent =
        "Balance: " +
        ethers.formatUnits(bal,18) +
        " JFC";
}

document.getElementById(
    "connectBtn"
).onclick = async () => {

    try {

        await window.ethereum.request({
            method: "eth_requestAccounts"
        });

        provider =
            new ethers.BrowserProvider(
                window.ethereum
            );

        signer =
            await provider.getSigner();

        contract =
            new ethers.Contract(
                TOKEN_ADDRESS,
                ABI,
                signer
            );

        await refreshBalance();

        document.getElementById(
            "status"
        ).textContent =
            "Connected";

    } catch(err) {

        console.error(err);

    }

};

document.getElementById(
    "etherscanBtn"
).onclick = () => {

    window.open(
        "https://sepolia.etherscan.io/address/" +
        TOKEN_ADDRESS,
        "_blank"
    );

};

document.getElementById(
    "watchBtn"
).onclick = async () => {

    await window.ethereum.request({

        method:
            "wallet_watchAsset",

        params: {

            type: "ERC20",

            options: {

                address:
                    TOKEN_ADDRESS,

                symbol:
                    "JFC",

                decimals:
                    18
            }
        }
    });

};
const TOKEN_ADDRESS =
"0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3";

function openExplorer() {

    window.open(
        "https://sepolia.etherscan.io/address/" +
        TOKEN_ADDRESS,
        "_blank"
    );

}

async function connectWallet() {

    try {

        const accounts =
            await window.ethereum.request({
                method: "eth_requestAccounts"
            });

        document.getElementById(
            "walletInfo"
        ).textContent =
        "Wallet: " + accounts[0];

        document.getElementById(
            "status"
        ).textContent =
        "Connected";

    }

    catch(err) {

        console.error(err);

    }

}

async function addToken() {

    try {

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

    }

    catch(err) {

        console.error(err);

    }

}

window.onload = () => {

    document.getElementById(
        "connectBtn"
    ).onclick = connectWallet;

    document.getElementById(
        "watchBtn"
    ).onclick = addToken;

    document.getElementById(
        "etherscanBtn"
    ).onclick = openExplorer;

};
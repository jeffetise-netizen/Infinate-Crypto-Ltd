/*
=================================================
INFINATE CRYPTO LTD™
JFC Wallet V2
Royal Sovereign Edition
=================================================
*/

const TOKEN_ADDRESS =
"0xb9Feb41565468F5081507E3f68fBc8Baead2e7f3";

const TOKEN_SYMBOL =
"JFC";

const TOKEN_DECIMALS =
18;

const SEPOLIA_CHAIN_ID =
11155111n;

let provider;
let signer;

/*
=================================================
CONNECT WALLET
=================================================
*/

async function connectWallet() {

    try {

        if (!window.ethereum) {

            updateStatus(
                "MetaMask not installed"
            );

            return;
        }

        await window.ethereum.request({

            method:
            "eth_requestAccounts"

        });

        provider =
        new ethers.BrowserProvider(
            window.ethereum
        );

        signer =
        await provider.getSigner();

        const address =
        await signer.getAddress();

        document.getElementById(
            "walletAddress"
        ).textContent =
        address;

        await verifyNetwork();

        await loadEthBalance();

        await loadJfcBalance();

        updateStatus(
            "Wallet Connected"
        );

    }

    catch(error) {

        console.error(error);

        updateStatus(
            error.message
        );

    }

}

/*
=================================================
VERIFY NETWORK
=================================================
*/

async function verifyNetwork() {

    try {

        const network =
        await provider.getNetwork();

        if (
            network.chainId !==
            SEPOLIA_CHAIN_ID
        ) {

            document.getElementById(
                "networkStatus"
            ).textContent =
            "Wrong Network";

            updateStatus(
                "Switch to Ethereum Sepolia"
            );

            return false;

        }

        document.getElementById(
            "networkStatus"
        ).textContent =
        "Ethereum Sepolia";

        return true;

    }

    catch(error) {

        console.error(error);

        return false;

    }

}

/*
=================================================
ETH BALANCE
=================================================
*/

async function loadEthBalance() {

    try {

        const address =
        await signer.getAddress();

        const balance =
        await provider.getBalance(
            address
        );

        document.getElementById(
            "ethBalance"
        ).textContent =

        Number(
            ethers.formatEther(balance)
        ).toFixed(4);

    }

    catch(error) {

        console.error(error);

    }

}

/*
=================================================
JFC BALANCE
=================================================
*/

async function loadJfcBalance() {

    try {

        const address = await signer.getAddress();
        const token = new ethers.Contract(
            TOKEN_ADDRESS,
            ["function balanceOf(address) view returns (uint256)"],
            provider
        );
        const balance = await token.balanceOf(address);

        document.getElementById("jfcBalance").textContent = Number(
            ethers.formatUnits(balance, TOKEN_DECIMALS)
        ).toFixed(4);

    }

    catch(error) {

        console.error(error);

    }

}

/*
=================================================
ADD JFC TO METAMASK
=================================================
*/

async function addJfcToken() {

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
                    TOKEN_SYMBOL,

                    decimals:
                    TOKEN_DECIMALS

                }

            }

        });

    }

    catch(error) {

        console.error(error);

    }

}

/*
=================================================
ETHERSCAN
=================================================
*/

function openExplorer() {

    window.open(

        "https://sepolia.etherscan.io/address/" +
        TOKEN_ADDRESS,

        "_blank"

    );

}

/*
=================================================
STATUS
=================================================
*/

function updateStatus(message) {

    const status =
    document.getElementById(
        "status"
    );

    if(status){

        status.textContent =
        message;

    }

}

/*
=================================================
EVENTS
=================================================
*/

window.onload = () => {

    const connectBtn =
    document.getElementById(
        "connectBtn"
    );

    const watchBtn =
    document.getElementById(
        "watchBtn"
    );

    const etherscanBtn =
    document.getElementById(
        "etherscanBtn"
    );

    if(connectBtn){

        connectBtn.onclick =
        connectWallet;

    }

    if(watchBtn){

        watchBtn.onclick =
        addJfcToken;

    }

    if(etherscanBtn){

        etherscanBtn.onclick =
        openExplorer;

    }

};

/*
=================================================
METAMASK EVENTS
=================================================
*/

if(window.ethereum){

    window.ethereum.on(

        "accountsChanged",

        () => {

            location.reload();

        }

    );

    window.ethereum.on(

        "chainChanged",

        () => {

            location.reload();

        }

    );

}
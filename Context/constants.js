import { ethers } from "ethers";
import Web3Model from "web3modal"

import ERC20Generator from "./ERC20Generator.json";
import icoMarketplace from "./icoMarketplace.json";

export const ERC20Generator_ABI = ERC20Generator.abi;
export const ERC20Generator_BYTECODE = ERC20Generator.bytecode;

export const ICO_MARKETPLACE_ADDRESS = process.env.NEXT_PUBLIC_ICO_MARKETPLACE_ADDRESS;
export const ICO_MARKETPLACE_ABI = icoMarketplace.abi;

export const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY;
export const PINATA_SECRET_KEY = process.env.NEXT_PUBLIC_PINATA_SECRET_KEY;

const networks = {
    polygon_amoy: {
        chainId: `0x${Number(80001).toString(16)}`,
        chainName: "Polygon Amoy",
        nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
        rpcUrls: ["https://rpc.ankr.com/polygon"],
        blockExplorerUrls: ["https://polygonscan.com/"],
    }, 
    polygon: {
        chainId: `0x${Number(80001).toString(16)}`,
        chainName: "Polygon Amoy",
        nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
        rpcUrls: ["https://rpc.ankr.com/polygon"],
        blockExplorerUrls: ["https://polygonscan.com/"],
    }, 
    bsc: {
        chainId: `0x${Number(80001).toString(16)}`,
        chainName: "Base Mainnet",
        nativeCurrency: { 
            name: "ETH", 
            symbol: "ETH", 
            decimals: 18,
        },
        rpcUrls: ["https://mainnet.base.org"],
        blockExplorerUrls: ["https://bscscan.com/"],
    }, 
    bsc: {
        chainId: `0x${Number(80001).toString(16)}`,
        chainName: "Base Mainnet",
        nativeCurrency: { 
            name: "ETH", 
            symbol: "ETH", 
            decimals: 18,
        },
        rpcUrls: ["https://mainnet.base.org"],
        blockExplorerUrls: ["https://bscscan.com/"],
    }, 
}; 


const changeNetwork = async ({ networkName }) => {
    try {
        if (!window.ethereum) throw new Error("No crypto wallet found");
        await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
                {
                    ...networks[networkName],
                },
            ],
        });
    } catch (err) {
        console.log(err.message);
    }
};

export const handleNetworkSwitch = async() => {
    const networkName = "polygon_amoy";
    await changeNetwork({ networkName });
};

export const sorternAddress = (address) => {
    `${address.slice(0, 5)}...${address.slice(address.length - 4)}`;
}

const fetch = (address, abi, signer) => new ethers.Contract(address, abi, signer);

export const ICO_MARKETPLACE_CONTRACT = async() => {
    try {
        const web3Modal = new Web3Model();
        const connection = await web3Modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetch(ICO_MARKETPLACE_ADDRESS, ICO_MARKETPLACE_ABI, signer);
        return contract;
    }
    catch (error) {
        console.log("Something went wrong while fetching contract", error);
    }
}
export const TOKEN_CONTRACT = async(TOKEN_ADDRESS) => {
    try {
        const web3Modal = new Web3Model();
        const connection = await web3Modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetch(TOKEN_ADDRESS, ERC20Generator_ABI, signer);
        return contract;
    }
    catch (error) {
        console.log("Something went wrong while fetching contract", error);
    }
}

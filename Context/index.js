import { useContext, useState, createContext, useEffect } from "react";
import React from "react";
import { ethers } from "ethers";
import Web3Modal from "web3modal";
import toast from "react-hot-toast";

import {ERC20Generator, ERC20Generator_BYTECODE, handleNetworkSwitch, sorternAddress, ICO_MARKETPLACE_ADDRESS, ICO_MARKETPLACE_ADDRESS, TOKEN_CONTRACT, PINATA_API_KEY, PINATA_SECRET_KEY, ICO_MARKETPLACE_CONTRACT} from "../Context/constants";
import { duration } from "drizzle-orm/gel-core";

const StateContext = createContext();

export const StateContextProvider = ({ children }) => {
    const [address, setAddress] = useState("");
    const [accountBalance, setAccountBalance] = useState(null);
    const [loader, setLoader] = useState(false);
    const [reCall, setReCall] = useState(0);
    const [currency, setCurrency] = useState("MATIC");

    // COMPONENT
    const [openBuyToken, setOpenBuyToken] = useState(false);
    const [openWithdrawToken, setOpenWithdrawToken] = useState(false);
    const [openTransferToken, setOpenTransferToken] = useState(false);
    const [openTokenCreator, setOpenTokenCreator] = useState(false);
    const [openCreateICO, setOpenCreateICO] = useState(false);

    const notifySuccess = (msg) => toast.success(msg, { duration: 200 });
    const notifyError = (msg) => toast.error(msg, { duration: 200 });

    const checkIfWalletIsConnected = async () => {
    try {
        if (!window.ethereum) return alert("Please install MetaMask.");
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        if (accounts.length) {
            setAddress(accounts[0]);
            const provider = new ethers.providers.Web3Provider(connection);
            const getbalance = await provider.getBalance(accounts[0]);
            const balance = ethers.utils.formatEther(getbalance);
            setAccountBalance(balance);
            return account[0];
        }
        else {
            console.log("No accounts found");
        }
    }
    catch (error) {
        console.log(error);
        throw new Error("No ethereum object.");
        notifyError("Something went wrong while connecting to wallet");
    }
};

    const connectWallet = async () => {
    try {
        if (!window.ethereum) return alert("Please install MetaMask.");
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        if (accounts.length) {
            setAddress(accounts[0]);
            const provider = new ethers.providers.Web3Provider(connection);
            const getbalance = await provider.getBalance(accounts[0]);
            const balance = ethers.utils.formatEther(getbalance);
            setAccountBalance(balance);
            return account[0];
        }
        else {
            console.log("No accounts found");
        }
    }
    catch (error) {
        console.log(error);
        throw new Error("No ethereum object.");
        notifyError("Something went wrong while connecting to wallet");
    }
};

// Main Function
    const _deployContract = async (signer, account, name, symbol, supply, imageURL) => {
        try {
            const factory = new ethers.ContractFactory(
                ERC20Generator_ABI,
                ERC20Generator_BYTECODE,
                signer
            );
            const toalSupply = Number(supply)
            const _initialSupply = ethers.utils.parseEther(
                totalSupply.toString(),
                "ether"
            );
            let contract = await factory.deploy(_initialSupply, name, symbol);

            const transaction = await contract.deployed();
            if(contract.address){
                const today = Date.now();
                let data = new Date(today);
                const _tokenCreatedDate = data.toLocaleDateString("en-US");

                const _token = {
                    account: account,
                    supply: supply.toString(),
                    name: name,
                    symbol: symbol,
                    tokenAddress: contract.address,
                    transactionHash: contract.deployTransaction.hash,
                    createdAt: _tokenCreatedDate,
                    logo: imageURL,
                };

                let tokenHistory = [];

                const history = localStorage.getItem("TOKEN_HISTORY");
                if (history) {
                    tokenHistory = JSON.parse(localStorage.getItem("TOKEN_HISTORY"));
                    tokenHistory.push(_token);
                    localStorage.setItem("TOKEN_HISTORY", tokenHistory);
                    setLoader(false);
                    setReCall(reCall + 1);
                    setOpenTokenCreator(false);
                }

                else{
                    tokenHistory = JSON.parse(localStorage.getItem("TOKEN_HISTORY"));
                    tokenHistory.push(_token);
                    localStorage.setItem("TOKEN_HISTORY", tokenHistory);
                    setLoader(false);
                    setReCall(reCall + 1);
                    setOpenTokenCreator(false);
                }
            }
        }
        catch (error) {
            console.log(error);
            notifyError("Something went wrong while deploying contract");
        }
    }

    const _createERC20 = async (token, account, imageURL) => {
        const { name, symbol, supply } = token;
        try {
            setLoader(true)
            notifySuccess("Creating token.... ");
            if (!name || !symbol || supply) {
                notifyError("Missing DATA");
            }
            else{
                const web3Modal = new Web3Model();
                const connection = await web3Modal.connect();
                const provider = new ethers.providers.Web3Provider(connection);
                const signer = provider.getSigner();

                _deployContract(signer, account, name, symbol, supply, imageURL);
            }
        }
        catch (error) {
            setLoader(false)
            notifyError("Something went wrong, try later");
            console.log(error);
        }
    };

    const GET_ALL_ICOSALE_TOKEN = async () => {
        try {
            setLoader(true);
            const address = await connectWallet();
            const contract = await ICO_MARKETPLACE_CONTRACT();
            if(address){
                const allICOSaleToken = await contract.getAllTokens;

                const _tokenArray = Promise.all(
                    allICOSaleToken.map(async (token) => {
                        const tokenContract = await TOKEN_CONTRACT(token?.token);

                        const balance = await tokenContract.balanceOf(
                            ICO_MARKETPLACE_ADDRESS
                        );

                        return {
                            creator: token.creator,
                            token: token.token,
                            name: token.name,
                            symbol: token.symbol,
                            supported: token.supported,
                            price: ethers.utils.formatEther(token?.prive.toString()),
                            icoSaleBal: ethers.utils.formatEther(balance.toString()),
                        };
                    })
                );
                setLoader(false);
                return _tokenArray;
            }
        }
        catch (error) {
            console.log(error);
            notifyError("Something went wrong while deploying contract");
        }
    }

    const GET_ALL_USER_ICOSALE_TOKEN = async () => {
        try {
            setLoader(true);
            const address = await connectWallet();
            const contract = await ICO_MARKETPLACE_CONTRACT();
            if(address){
                const allICOSaleToken = await contract.getTokenCreatedBy(address);

                const _tokenArray = Promise.all(
                    allICOSaleToken.map(async (token) => {
                        const tokenContract = await TOKEN_CONTRACT(token?.token);

                        const balance = await tokenContract.balanceOf(
                            ICO_MARKETPLACE_ADDRESS
                        );

                        return {
                            creator: token.creator,
                            token: token.token,
                            name: token.name,
                            symbol: token.symbol,
                            supported: token.supported,
                            price: ethers.utils.formatEther(token?.prive.toString()),
                            icoSaleBal: ethers.utils.formatEther(balance.toString()),
                        };
                    })
                );
                setLoader(false);
                return _tokenArray;
            }
        }
        catch (error) {
            console.log(error);
            notifyError("Something went wrong while deploying contract");
        }
    }

    const createICOSALE = async (icoSale) => {
        try {
            const {address, price } = icoSale;
            if(!address | !price) return notifyError("Data is Missing");

            setLoader(true)
            notifySuccess("Creating icoSale...")
            await connectWallet();

            const contract = await ICO_MARKETPLACE_CONTRACT();

            const payAmount = ethers.utils.parseUnits(price.toString(), "ethers");

            const transaction = await contract.createICOSale(address, payAmount, {
                gasLimit: ethers.utils.hexlify(8000000),
            });
            await transaction.wait();
            if(transaction.hash){
                setLoader(false)
                setOpenCreateICO(false);
                setReCall(reCall+1)
            }
        }
        catch (error) {
            setLoader(false)
            setOpenCreateICO(false)
            console.log(error);
            notifyError("Something went wrong while deploying contract");
        }
    }

    const buyToken = async (tokenAddress, tokenQuentity) => {
        try {
            setLoader(true);
            notifySuccess("Purchase token...");

            const address = await connectWallet();
            const contract = await ICO_MARKETPLACE_CONTRACT();

            const _totalBal = await contract.getBalance(tokenAddress);
            const _tokenDetails = await contract.getTokenDetails(tokenAddress);

            const avalableToken = ethers.utils.formatEther(_tokenBal.toString());
            
            if(avalableToken > 0){
                const price = ethers.utils.formatEther(_tokenDetails.price.toString()) * Number(tokenQuentity);
                const payAmount = ethers.utils.parseUnits(price.toString(), "ether");

                const transaction = await contract.buyToken(
                    tokenAddress,
                    Number(tokenQuentity),
                    {
                        value: payAmount.toString(),
                        gasLimit: ethers.utils.hexlify(8000000),
                    }
                );
                await transaction.wait();
                setLoader(false);
                setReCall(reCall + 1);
                setOpenBuyToken(false);
                notifySuccess("Transaction completed successfully");
            }
            else{
                setLoader(false);
                setOpenBuyToken(false);
                notifyError("Your token balance is 0");
            }
        }
        catch (error) {
            setLoader(false);
            setOpenBuyToken(false);
            console.log(error);
            notifyError("Something went wrong while deploying contract");
        }
    }

    const transferTokens = async () => {
        try {
            if(!transferTokenData.address || !transferTokenData.amount || !transferTokenData.tokenAdd){
                return notifyError("Data is Missing");
            }
            setLoader(true);
            notifyError("transactions is processing...");
            const address = await connectWallet();
            const contract = await ICO_MARKETPLACE_CONTRACT();
            const _avalibleBal = await contract.balanceOf(address)
            const avalableToken = ethers.utils.formatEther(_avalibleBal.toString());

            if(avalableToken > 1){
                const payAmount = ethers.utils.parseUnits(
                    transferTokensData.amount.toString(),
                    "ether"
                );
                const transaction = await contract.transfer(
                    transferTokenData.address,
                    payAmount,
                    {
                        gasLimit: ethers.utils.hexlify(8000000)
                    }
                );
                await transaction.wait();
                setLoader(false);
                setReCall(reCall + 1);
                setOpenTransferToken(false);
                notifyError("transaction completed successfully");
            }
            else{
                setLoader(false);
                setReCall(reCall + 1);
                setOpenTransferToken(false);
                notifyError("Your Balance is 0");
            }
        }
        catch (error) {
            setLoader(false);
            setReCall(reCall + 1);
            setOpenTransferToken(false);
            notifyError("Something went wrong");
            console.log(error);
        }
    }

    const withdrawTokens = async (withdrawQuentity) => {
        try {
            if(!withdrawQuentity.amount || !withdrawQuentity.token){
                return notifyError("Data is missing");
            }

            setLoader(true)
            notifySuccess("Transaction is processing...");

            const address = await connectWallet();
            const contract = await ICO_MARKETPLACE_CONTRACT();

            const payAmount = ethers.utils.parseUnits(
                widthdrawQuentity.amount.toString(),
                "ether"
            );
            const transaction = await contract.withdrawToken(
                withdrawQuentity.token,
                payAmount,
                {
                    gasLimit: ethers.utils.hexlify(8000000),
                }
            );
            await transaction.wait();
            setLoader(false);
            setReCall(reCall + 1);
            setOpenWithdrawToken(false);
            notifySuccess("Transaction completed");
        }
        catch (error) {
            setLoader(false);
            setReCall(reCall + 1);
            setOpenBuyToken(false);
            console.log(error);
            notifyError("Something went wrong");
        }
    }

    return <StateContext.Provider value={{}}>{children}</StateContext.Provider>
};

export const useState = () => useContext(StateContext);
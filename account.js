
/* =================================
   APNA WALLET - ACCOUNT INFORMATION
================================= */

// User Account Details
const pakwalletUser = {
    name: "Najam",
    mobile: "03001234567",
    accountNumber: "PW-000123",
    accountType: "Current",
    balance: 0,

    currency: "PKR",
    status: "Active"
};

// Make account data available to all pages
window.pakwalletUser = pakwalletUser;

// New Apna Wallet name (compatibility)
window.apnawalletUser = pakwalletUser;


// Format balance with Pakistani currency
function formatBalance(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK");
}


// Update wallet balance (Demo only)
function updateBalance(amount) {
    const newAmount = Number(amount);

    if (!Number.isFinite(newAmount) || newAmount < 0) {
        return false;
    }

    pakwalletUser.balance = newAmount;
    return true;
}


// Get current wallet balance
function getWalletBalance() {
    return pakwalletUser.balance;
}

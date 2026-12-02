# TAPE

TAPE is a mobile-first app for launching and trading community tokens. The app is live on Robinhood Chain Testnet. Token pages bring together market data, risk signals, holder chat, and creator livestreams.

- [Open TAPE](https://onetape.app)
- [TAPE on X](https://x.com/onetapeapp)
- [Launch factory on Robinhood Chain Testnet](https://explorer.testnet.chain.robinhood.com/address/0xFAE3Cc764754452dD84b7E11fb6323947C58D29A)

## Smart contract sample

[`TapeToken.sol`](contracts/src/TapeToken.sol) is the fixed-supply ERC-20 implementation used for token launches. The constructor assigns the entire supply to the initial holder. The contract exposes ERC-20 transfers and allowances and has no external mint function.

To compile the sample with [Foundry](https://book.getfoundry.sh/), run `forge build` from `contracts/`. The project pins Solidity 0.8.26 and requires no Solidity library dependencies.

The compiled runtime code matches all three tokens listed in the public testnet catalog at the time of review, after removing compiler metadata.

## Mobile design

Each screenshot can be reproduced from its HTML below. Download the repository and open any file in `design/screens/` in a browser. The mobile installation preview uses markup from the live site and the [application CSS](design/install-component/install-pwa.module.css). The [React component](design/install-component/InstallPwa.tsx) shows how the installed app is detected and how the mobile browser handles the installation prompt. The other screens are design previews with illustrative tokens, prices, and chat messages. The [theme sample](design/theme.css) contains colors and type settings used in the mobile interface.

| [Mobile installation](design/screens/mobile-install.html) | [Discovery](design/screens/discovery.html) | [Token page](design/screens/token-page.html) |
| --- | --- | --- |
| <img src="design/mobile-install.png" width="220" alt="TAPE installation instructions on a phone"> | <img src="design/discovery.png" width="220" alt="Token discovery with market filters and trending entries"> | <img src="design/token-page.png" width="220" alt="Token page with a price chart, holder list, and risk disclosure"> |

| [Risk prompt](design/screens/buy-risk.html) | [Holder chat](design/screens/token-chat.html) | [Creator livestream](design/screens/livestream.html) |
| --- | --- | --- |
| <img src="design/buy-risk.png" width="220" alt="Risk prompt with holder concentration and launch activity"> | <img src="design/token-chat.png" width="220" alt="Token chat with a livestream card and holder reactions"> | <img src="design/livestream.png" width="220" alt="Creator livestream with reactions and its attached token chat"> |

| [Token launch](design/screens/token-launch.html) |
| --- |
| <img src="design/token-launch.png" width="220" alt="Mobile token launch form with name, ticker, and links"> |

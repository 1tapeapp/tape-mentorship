// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title TapeToken
 * @notice Fixed supply ERC-20 token for the TAPE platform (D07).
 * Key Properties:
 * - Immutable supply of strictly 1 Billion tokens (1,000,000,000 * 10^18).
 * - No minting after initial deployment.
 * - No burn (except voluntary user transfer to 0xdead).
 * - No pause, freeze, blacklist, or upgradeability backdoors (D07).
 */
contract TapeToken {
    string public name;
    string public symbol;
    uint8 public constant decimals = 18;
    uint256 public constant TOTAL_SUPPLY = 1_000_000_000 * 10**18;
    uint256 public totalSupply;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor(string memory _name, string memory _symbol, address initialHolder) {
        require(initialHolder != address(0), "Invalid initial holder");
        name = _name;
        symbol = _symbol;
        totalSupply = TOTAL_SUPPLY;
        balanceOf[initialHolder] = TOTAL_SUPPLY;
        emit Transfer(address(0), initialHolder, TOTAL_SUPPLY);
    }

    function transfer(address to, uint256 value) external returns (bool) {
        require(to != address(0), "ERC20: transfer to zero");
        require(balanceOf[msg.sender] >= value, "ERC20: insufficient balance");
        balanceOf[msg.sender] -= value;
        balanceOf[to] += value;
        emit Transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) external returns (bool) {
        require(spender != address(0), "ERC20: approve to zero");
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) external returns (bool) {
        require(to != address(0), "ERC20: transfer to zero");
        require(balanceOf[from] >= value, "ERC20: insufficient balance");
        require(allowance[from][msg.sender] >= value, "ERC20: insufficient allowance");

        if (allowance[from][msg.sender] != type(uint256).max) {
            allowance[from][msg.sender] -= value;
        }

        balanceOf[from] -= value;
        balanceOf[to] += value;
        emit Transfer(from, to, value);
        return true;
    }
}
